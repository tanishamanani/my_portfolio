# Software Developer Portfolio Starter

A responsive, editable, single-page portfolio made with plain HTML, CSS and JavaScript. No npm, Angular installation, backend, API keys or paid hosting are required for the portfolio itself.

All bracketed content is a placeholder. The included images are illustrative placeholders, not real project screenshots. The project and social links remain disabled until you add your real URLs.

## 1. Open the project in VS Code

1. Extract the ZIP file to a folder on your computer (for example, Documents).
2. Install Visual Studio Code from https://code.visualstudio.com/ if needed.
3. In VS Code, choose **File → Open Folder**.
4. Select the extracted **portfolio-starter** folder. You should see:

```text
portfolio-starter/
├── index.html
├── style.css
├── script.js
├── README.md
├── .nojekyll
└── images/
    ├── profile-placeholder.png
    ├── project-1-placeholder.png
    ├── project-2-placeholder.png
    └── project-3-placeholder.png
```

## 2. See your portfolio locally

**Quickest method:** Open index.html directly in Chrome, Edge or Firefox. The site works without a server.

**Recommended for editing:** In VS Code, open Extensions (Ctrl+Shift+X), search for and install the Live Server extension by Ritwick Dey. Right-click index.html and choose **Open with Live Server**. Your browser opens a local URL. Save changes (Ctrl+S) and the page will refresh.

Alternatively, if Python is installed, open **Terminal → New Terminal**, then run:

```bash
python -m http.server 8000
```

On Windows, use `py -m http.server 8000` if `python` is not recognized. Open http://localhost:8000/ in your browser. Stop the server with Ctrl+C. No port forwarding is needed.

## 3. Personalize the site (index.html)

Open index.html. Search for "Your Name" and replace every occurrence with your actual name, including the browser tab title, navbar, profile caption and footer. Replace the bracketed text with your real information.

- Home: name, role, introduction.
- About: background, education, experience and optional location. Omit personal details you do not want public.
- Skills: replace technology and tool placeholders with skills you actually know. Delete unused list items or categories.
- Projects: replace each project name, description, contribution and technology stack.
- Contact: provide public-facing contact information and profile URLs.

Use Ctrl+F to find remaining "[" and "Your Name" placeholders. Before publication, remove the starter instructions under the Skills and Projects headings or replace them with your own brief descriptions. Remove the project note after setting links. Change the meta description to your customized summary.

## 4. Add your screenshots and profile photo

1. Open your actual website in a browser.
2. Capture a screenshot of a meaningful view. On Windows, Windows+Shift+S opens Snipping Tool.
3. Remove or obscure confidential information before saving the image.
4. Put it in the images folder. Use a simple lowercase filename like project-1.png.
5. Find the matching image in index.html, then update its src and alt text:

```html
<img src="images/project-1.png"
     alt="[Describe the actual screen shown]"
     width="960" height="600" loading="lazy">
```

Update width and height to match the new image dimensions if they differ. The card displays images in a 16:10 frame; choose screenshots with a similar ratio or change the CSS object-fit property to contain if you prefer showing the full screenshot.

For a profile photo, also change the profile image's src, alt and dimensions. If you do not want a public photo, keep the neutral illustration and remove the "ADD YOUR PHOTO" placeholder by replacing the image with a neutral asset you own, or remove the hero-visual div and change hero-grid to one column.

## 5. Make project links work

Find the relevant project card and replace the disabled Live demo anchor with this pattern, using your actual hosted URL:

```html
<a class="button primary small configurable-link"
   href="https://your-real-demo-url.example"
   target="_blank" rel="noopener noreferrer">
   Live demo <span aria-hidden="true">↗</span>
</a>
```

The example address is not a real website; replace it. Repeat for the Source code link with your public repository URL. Remove any link you cannot share.

For your email, set href="mailto:YOUR_REAL_EMAIL" on the Email anchor and replace the visible placeholder. Set href to your real LinkedIn and GitHub profile addresses on those anchors. Remove aria-disabled="true" when adding a real href. Never add passwords or secret API keys in HTML or JS.

To add a fourth project, duplicate an entire project-card article in the projects-grid div. Change all its content, image and URLs. Delete project cards you don't need.

## 6. Customize the design (style.css)

At the top of the CSS file, the :root variables control the background, surface, text and accent colors. Adjust the --accent value if you want a different highlight color. The dark mode colors are defined in :root[data-theme="dark"].

The media queries near the bottom define desktop, tablet and mobile layouts. The small-screen navigation, automatic active navigation section, theme toggle, and current year are handled by script.js.

## 7. Test before publishing

- Open the portfolio on desktop, tablet and mobile. In Chrome/Edge, press F12 and toggle Device Toolbar (Ctrl+Shift+M).
- Click all five navigation links.
- On mobile, open/close the navigation menu and select a section.
- Try light/dark mode.
- Open your actual project links in a private/incognito browser window to confirm they work without being signed into your own account.
- Check the spelling and that screenshots match each project.
- Delete all unneeded placeholder cards, links and personal details.

## 8. Deploy for free to GitHub Pages (no Git commands needed)

1. Sign in to https://github.com/ or create an account.
2. Click **+ → New repository**.
3. Enter a name like `my-portfolio`. Choose **Public** for GitHub Free. Do not add private or confidential information. Create the repository.
4. On the repository page, choose the upload-files option (or **Add file → Upload files**).
5. Upload the **contents** of the portfolio-starter folder, not the outer folder or ZIP. Keep the images directory intact. The repository's main branch root should contain index.html, style.css, script.js and images/. README.md and .nojekyll can also be uploaded; .nojekyll is optional for this plain static site.
6. Commit the changes to the main branch.
7. Open the repository's **Settings → Pages**.
8. Under Build and deployment, select **Deploy from a branch**.
9. Choose **main** and **/(root)**, then click Save.
10. Wait for the deployment to complete. Check the repository's Actions tab for status. Return to Settings → Pages and open the live website.

The public URL for a project site normally looks like:

```text
https://YOUR-GITHUB-USERNAME.github.io/my-portfolio/
```

If you name the repository YOUR-GITHUB-USERNAME.github.io, the URL is normally https://YOUR-GITHUB-USERNAME.github.io/.

Share the actual URL GitHub provides with recruiters or anyone you want to view your portfolio.

### If you prefer Git commands

Install Git from https://git-scm.com/. Create an empty public repository first. In the VS Code terminal at the portfolio-starter folder, run:

```bash
git init
git add .
git commit -m "Create portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/my-portfolio.git
git push -u origin main
```

Replace the example URL with your repository's URL. If Git asks for a name/email, configure your Git identity and authenticate through GitHub's supported sign-in flow. Then enable Pages as described above. If you instead initialized the remote with files, use the browser upload method or clone that repo before committing your portfolio.

### Update your live portfolio later

Edit the files locally, then upload the changed files to the same main branch and commit, or use `git add .`, `git commit -m "Update portfolio"`, and `git push` if you used Git. GitHub Pages republishes the updated files from the configured source.

### Common problems

- 404: check that index.html is at the publishing folder's root and that the Pages deployment completed.
- Broken styling/images: check capitalization in filenames and relative paths such as images/project-1.png.
- Demo unavailable: the portfolio does not host the websites inside your project cards. Deploy those separately and paste their public URLs.
- Backend/database errors: GitHub Pages serves static files only; .NET APIs, databases and other server-side components require their own hosting and secure configuration.

Official documentation:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://code.visualstudio.com/docs/terminal/basics

## 9. Protect your work and your privacy

Only publish code, screenshots and project URLs you are authorized to share. Never publish private employer code, production credentials, tokens, customer information, business records or a live production database. For internal applications, use approved screenshots, an authorized demo with fictional data, or describe your contributions without sharing private links.

The contact links use email/profile URLs; there is no server-side form, database or automated mail delivery.
#   m y _ p o r t f o l i o  
 