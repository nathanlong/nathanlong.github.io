#!/bin/zsh

# Header logging
e_header() {
  printf "\n$(tput setaf 7)%s$(tput sgr0)\n" "$@"
}

# Success logging
e_success() {
  printf "$(tput setaf 64)✓ %s$(tput sgr0)\n" "$@"
}

# Error logging
e_error() {
  printf "$(tput setaf 1)x %s$(tput sgr0)\n" "$@"
}

# Warning logging
e_warning() {
  printf "$(tput setaf 136)! %s$(tput sgr0)\n" "$@"
}

# Question prompts
e_question() {
  printf "$(tput setaf 2)? %s$(tput sgr0)\n" "$@"
}

# Ask for confirmation before proceeding
seek_confirmation() {
  printf "\n"
  e_warning "$@"
  # zsh syntax: -k 1 reads one key, "REPLY?..." is the prompt
  read -k 1 "REPLY?Continue? (y/n) "
  printf "\n"
}

# Test whether the result of an 'ask' is a confirmation
is_confirmed() {
  if [[ "$REPLY" =~ ^[Yy]$ ]]; then
    return 0
  fi
  return 1
}

# Frontmatter value as a double-quoted YAML string, so ':' or '#' in a title
# can't break the file
yaml_string() {
  local value=${1//\\/\\\\}
  printf '"%s"' "${value//\"/\\\"}"
}

# Open a file in $VISUAL or $EDITOR, if set and we're at a terminal.
# ${=editor} splits the command, so EDITOR="code -w" works.
open_in_editor() {
  local editor=${VISUAL:-${EDITOR:-}}
  [[ -n $editor && -t 1 ]] || return 0
  ${=editor} "$1"
}
