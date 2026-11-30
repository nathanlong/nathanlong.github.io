## Nathan's Website-Garden-Thing

Yep. It's mine. And it's in progress, soooooo....

### Newsletter

1. `./bin/new-issue.sh` creates the next issue in `src/content/newsletter/`. Rename it to `.mdx` to use `<Figure>` for images.
2. Deploy, then paste the Markdown into Buttondown to send.

Each issue gets a social card at `/og/newsletter/<issue>.jpg` (cached in `node_modules/.cache/og-cards`). It uses the issue's first large image, and these optional frontmatter fields override it:

```yaml
social:
  image: '@media/x.jpg' # or false for no image
  focus: top # crop focus, like CSS object-position: "50% 15%"
  hat: trucker # or false; default is a hat in season on the send date
```
