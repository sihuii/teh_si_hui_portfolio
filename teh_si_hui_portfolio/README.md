# Teh Si Hui — Personal Portfolio

A responsive, single-page portfolio built with plain HTML, CSS and JavaScript.

## Files

- `index.html` — page content and structure
- `style.css` — colours, layout, responsive styling and animations
- `script.js` — mobile menu, scroll reveal and footer year
- `images/` — place your profile photo and project screenshots here
- `documents/` — place your resume and certificates here when ready

## Open in Visual Studio Code

1. Download and extract `teh_si_hui_portfolio.zip`.
2. Open Visual Studio Code.
3. Select **File → Open Folder...** and choose the extracted `teh_si_hui_portfolio` folder.
4. Open `index.html`.
5. To preview it, either:
   - double-click `index.html` in File Explorer to open it in your browser, or
   - install the **Live Server** extension in VS Code, right-click `index.html`, and select **Open with Live Server**.
6. When you edit and save the files, Live Server refreshes the browser preview.

The Google Fonts in the page use an internet connection. If offline, the page will use fallback fonts.

## Updating the portfolio

### Add a profile photo
Put your photo in the `images` folder. When you are ready, you can add an image element in the hero section of `index.html` and style it in `style.css`. The current hero illustration is made with CSS, so no photo is required.

### Add a project
Find the `<!-- Add project cards here ... -->` comment in `index.html`. Replace the temporary “Projects are on the way” panel with cards such as:

```html
<article class="project-card">
  <p class="card-kicker">NETWORKING · YEAR 2</p>
  <h3>Project title</h3>
  <p>Briefly explain the goal, what you did and what you learned.</p>
  <p class="project-tools">Tools: Tool 1 · Tool 2</p>
</article>
```

Add screenshots to `images/` and refer to them with paths such as `images/project-networking.png`.

### Add your resume or certificates
Place the PDF files inside `documents/`, then add links in the Education or Contact section, for example:

```html
<a href="documents/resume.pdf" target="_blank" rel="noopener">View my resume</a>
```

### Update your details
Edit the relevant text directly in `index.html`. Update colours and spacing in `style.css`. Update interactions in `script.js`.

## Before publishing

- Check that your email and LinkedIn link are correct.
- Only include project screenshots that do not reveal passwords, private IP details, personal data, or confidential information from an internship.
- Add project descriptions that explain your own contribution.
- Test the site on both desktop and mobile.
