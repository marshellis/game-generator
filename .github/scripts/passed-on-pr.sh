#!/usr/bin/env bash
# In the merge queue: did check $1 pass on the newest commit of the pull request being merged? Exit 0 = yes. Anything else = run the tests here.
# (A pull request can enter the queue seconds after a push, before its own tests have started. #344 did.)
set -uo pipefail
pr=$(sed -nE 's#^refs/heads/gh-readonly-queue/.+/pr-([0-9]+)-[0-9a-f]+$#\1#p' <<<"${GITHUB_REF:-}")
[ -n "$pr" ] || { echo "no pull request in ${GITHUB_REF:-}" >&2; exit 1; }
sha=$(gh api "repos/$GITHUB_REPOSITORY/pulls/$pr" --jq .head.sha) || exit 1
said=$(gh api "repos/$GITHUB_REPOSITORY/commits/$sha/check-runs?check_name=$1" --jq '[.check_runs[].conclusion] | unique | join(",")') || exit 1
echo "$1 on #$pr (${sha:0:7}): ${said:-not finished}" >&2
[ "$said" = success ]
