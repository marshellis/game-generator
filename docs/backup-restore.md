# Backup and restore (Redis: accounts, households, profiles, progress, scores)

**Why:** the production database was once simply gone and every account and score with it.

**How it works:** `.github/workflows/backup.yml` (nightly) calls `GET /api/admin/backup` with `BACKUP_TOKEN`. The site
dumps its own Redis, encrypts the dump to `BACKUP_PUBLIC_KEY` (RSA-OAEP + AES-256-GCM) and returns ciphertext only. CI
stores it as a 30-day artifact. Ephemeral keys (lockouts, replay guards, health pings) are skipped. An empty database
is refused, so a lost DB shows up as a failed run instead of a "successful" empty backup.

**Last drill:** 2026-12-26. A fresh backup opened with the key from the vault, all 37 records, nothing written. (Put the new date here, in the same form, after each drill. The nightly workflow has a second job that goes red when there is no
date or it is more than 100 days old. It never stops the backup itself.)

**Keys:** the private key is the only way to read a backup. Its one home is **Bailey's Canopy vault**, name `BACKUP_PRIVATE_KEY`: not a file on a machine, not
the repo, not GitHub. Lose it and the backups are unreadable; leak it and every backup (children's nicknames, birth years, progress) is readable by whoever
also has an artifact.

**Can the older backups be read? No, as far as we know.** The first key pair (2026-11-01) was kept only as a file on one of Bailey's machines, which has since
been retired, and was never put in the vault. On 2026-12-25 it was not in the vault, nor on the two machines that could be searched. So treat every backup made
with that pair as unreadable. Nothing was lost by it: the live database is healthy.

**Which key opens what.** The pair made on 2026-12-26 is in the vault (public half: sha256 `010633573a78c0fa…`). It opens backups made after the site was
redeployed with it that day, and none from before. The last of the unreadable ones is deleted by GitHub 30 days after it was made.

## New key pair
1. Make the pair (RSA 3072) in memory and file the private half with `canopy agent cred request --set BACKUP_PRIVATE_KEY=-` (value on stdin); the owner approves it.
   File it as **PKCS#8 DER in base64, on one line** (a PEM reaches a runner too since 2026-12-26, but the key now in the vault has this form). A 4096-bit key is too long for the vault.
   Nothing else happens until `canopy cred exec --ref BACKUP_PRIVATE_KEY -- <command>` can use it.
2. Set `BACKUP_PUBLIC_KEY` in Vercel and redeploy.
3. Run `backup.yml` by hand, then do the drill below on that backup, with the key from the vault.
4. Keep the old private key, under another name, for the 30 days its backups exist.

## Restore drill (every 100 days, and after a new key)
```
cd site
gh run download -R marshellis/game-generator -n games-backup           # newest artifact
# the key goes from the vault to this one command: never type it, print it or write it to a file
canopy cred exec --ref BACKUP_PRIVATE_KEY -- node scripts/restore.mjs games-backup-YYYY-MM-DD.enc   # dry run: time + key counts, writes nothing
```
Compare the time and the number of keys with the `x-backup` lines in that run's log, delete the downloaded file, and write the date in "Last drill" above.

## A real restore
```
KV_REST_API_URL=... KV_REST_API_TOKEN=... canopy cred exec --ref BACKUP_PRIVATE_KEY -- node scripts/restore.mjs games-backup-YYYY-MM-DD.enc --apply
```
`--apply` keeps keys that already exist; add `--overwrite` to replace them. After restoring, `GET /api/health` must say ok, and follow
[data-retention.md](data-retention.md) for accounts that were deleted since the backup.
