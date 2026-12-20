# Multimodal Machine Learning course site

A static site for GitHub Pages. There is no build step.

## Publish it

1. Create a public repository on GitHub, for example `multimodal-ml`.
2. Choose **Add file > Upload files**, drag in everything in this folder (`index.html`, `assets/`, `README.md`, `.nojekyll`) and commit.
3. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. The site appears at `https://<your-username>.github.io/<repository>/`.

`.nojekyll` is a hidden file. If your computer does not show it, skip it: the site works without it.

## Update it

Edit `assets/course-data.js`. You can do this on GitHub with the pencil button.

| To change | Edit |
| --- | --- |
| Term, email, office hours, TA | `term` and `info` |
| Dates and the "This week" marker | `termStart: "YYYY-MM-DD"`, the first day of week 1 |
| A week moved by a holiday | add `date: "YYYY-MM-DD"` to that week; later weeks follow |
| Slides | upload to `slides/`, then `slides: [["Lecture 1", "slides/week01.pdf"]]` |
| Readings | `readings: [["Paper title", "https://..."]]` |
| Homework handouts | upload to `homework/`, then set `link` |

Policies, resources and the course description are plain text in `index.html`. Colours and layout are in `assets/style.css`.

To preview it on your computer, open `index.html` in a browser.
