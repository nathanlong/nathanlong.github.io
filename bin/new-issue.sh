#!/bin/zsh
# Creates the next newsletter issue with its frontmatter filled in.
set -eu
cd "${0:A:h}/.."
source ./bin/utils.sh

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
new_path="src/content/newsletter/${issue}-${slug}.mdx"

doodle="newsletter-${issue}--01.jpg"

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
  echo "import Figure from '@components/content/Figure.astro';"
  echo
  echo 'Hey friends,'
  echo
  echo
  echo
  echo '{/* Weekly doodle: save it as media/'"${doodle}"' (build fails until it exists) */}'
  echo "<Figure image=\"@media/${doodle}\" alt=\"\" width={300} />"
  echo
} > "$new_path"

e_success "New issue created: ${new_path}"
e_warning "Save this week's doodle as media/${doodle} and fill in its alt text"
open_in_editor "$new_path"
