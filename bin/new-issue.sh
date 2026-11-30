#!/bin/zsh
# Creates the next newsletter issue with its frontmatter filled in.
set -eu
cd "${0:A:h}/.."
source ./bin/utils.sh

# Frontmatter value as a double-quoted YAML string, so ':' or '#' in a title
# can't break the file
yaml_string() {
  local value=${1//\\/\\\\}
  printf '"%s"' "${value//\"/\\\"}"
}

last_issue=$(grep -h '^issue:' src/content/newsletter/*.md* | awk '{print $2}' | sort -n | tail -1)
issue=$((last_issue + 1))

e_header "Creating issue #${issue}..."
e_question "What's the title? (string)"
read -r title
e_question "What's the description? (string, optional)"
read -r description

slug=$(print -r -- "$title" | tr '[:upper:]' '[:lower:]' | sed -E 's/[^a-z0-9]+/-/g; s/^-|-$//g')
# A title with no ASCII letters or digits (emoji, say) leaves nothing
[[ -n $slug ]] || slug=issue
new_path="src/content/newsletter/${issue}-${slug}.md"

# ISO timestamp with offset, so the date doesn't shift by timezone
new_date="$(date '+%Y-%m-%dT%H:%M:%S%z')"

{
  echo '---'
  echo "title: $(yaml_string "$title")"
  echo "issue: ${issue}"
  echo "pubDate: ${new_date}"
  [[ -n $description ]] && echo "description: $(yaml_string "$description")"
  echo '---'
  echo
  echo 'Hey friends,'
  echo
} > "$new_path"

e_success "New issue created: ${new_path}"
e_warning "Add images with <Figure> by renaming it to .mdx (see src/components/content/Figure.astro)"
