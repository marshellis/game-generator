#!/usr/bin/env bash
# This repository is public, and what is public cannot be taken back. A pull request may not carry anybody's personal email address: not in its
# text, not in a commit's message, not as a commit's author. It says which commit, never the address.
# A computer's own name (someone@Mac.localdomain) is not an address and passes.
# Usage: no-addresses.sh <owner/repo> <pull request>   (needs GH_TOKEN)
set -euo pipefail
repo=$1 pr=$2 personal='[a-z0-9_+-]@(gmail|googlemail|icloud|me|mac|outlook|hotmail|live|yahoo|proton|protonmail|aol)[.](com|co|net|me|ca|fr)([^a-z]|$)' bad=0
if gh api "repos/$repo/pulls/$pr" --jq '.title, .body // ""' | grep -qiE "$personal"; then
  echo "::error::The pull request's text has a personal email address. Edit it (first name only) and run this again."; bad=1
fi
for sha in $(gh api --paginate "repos/$repo/pulls/$pr/commits" --jq ".[] | select([.commit.author.email, .commit.committer.email, .commit.message] | map(test(\"$personal\"; \"i\")) | any) | .sha[0:7]"); do
  echo "::error::Commit $sha has a personal email address (its author or its message). Use the @users.noreply.github.com address, and a first name only."; bad=1
done
exit $bad
