#!/bin/zsh
set -eu
cd "${0:A:h}/.."
source ./bin/utils.sh

timestamp=$(date "+%y%m%d")
build_dir='dist'
deploy_dir='.gh-pages'
branch='gh-pages'

# Deploy only committed work, so the live site always matches a commit
if [[ -n $(git status --porcelain) ]]; then
  e_error "Uncommitted changes — commit or stash them before deploying"
  git status --short
  exit 1
fi
source_sha=$(git rev-parse --short HEAD)

# Warn (don't stop) when the deployed commit isn't on the remote yet
unpushed=$(git rev-list --count '@{u}..HEAD' 2>/dev/null || echo '?')
if [[ $unpushed != 0 ]]; then
  seek_confirmation "$(git branch --show-current) has ${unpushed} unpushed commit(s), or no upstream"
  is_confirmed || exit 1
fi

./bin/media.sh check
./bin/media.sh backup

e_header "Building site..."
npm run build
e_success "Built!"

# Remove the worktree however the script ends, so a failed step doesn't
# leave it behind
cleanup() {
  if [[ -d $deploy_dir ]]; then
    git worktree remove --force $deploy_dir
  fi
}
trap cleanup EXIT

e_header "Attaching git worktree..."
rm -rf $deploy_dir
git worktree prune
git worktree add $deploy_dir $branch

# Guard: never commit unless we're really in the gh-pages worktree
if [[ ! -f $deploy_dir/.git || $(git -C $deploy_dir branch --show-current) != $branch ]]; then
  e_error "Worktree not on $branch — aborting"
  exit 1
fi

e_header "Syncing build into worktree..."
rsync -a --checksum --delete --exclude='.git' $build_dir/ $deploy_dir/

message="build $timestamp ($source_sha)"
e_header "Creating new build: $message"
git -C $deploy_dir add --all
git -C $deploy_dir commit --amend --reset-author --message "$message"
git -C $deploy_dir push origin $branch --force-with-lease

e_success "Build $timestamp ($source_sha) pushed to remote"
