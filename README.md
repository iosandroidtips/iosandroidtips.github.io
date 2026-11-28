# iOS & Android Tips — GitHub Pages starter

A bilingual-ready Jekyll technology blog for GitHub Pages, with Pages CMS editing, SEO basics, YouTube embeds, responsive layout, category browsing, search, sitemap, RSS and AdSense placeholders.

## 1. Create the GitHub repository

Create a **public** repository named exactly:

`YOUR-USERNAME.github.io`

Upload all files and folders from this ZIP to the repository root (not the ZIP file itself).

## 2. Configure the site URL

Edit `_config.yml` and replace `YOUR-USERNAME` in `url` with your GitHub username.

Also edit `robots.txt` and replace the same placeholder in the sitemap URL.

## 3. Enable GitHub Pages

Repository → Settings → Pages → Build and deployment:
- Source: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`
- Save

Wait for the deployment to finish. Your website address will be `https://YOUR-USERNAME.github.io`.

## 4. Connect Pages CMS (visual editor)

1. Open https://app.pagescms.org/
2. Sign in with GitHub.
3. Install/authorize the Pages CMS GitHub App for your account.
4. Open the `YOUR-USERNAME.github.io` repository and select branch `main`.
5. Pages CMS reads `.pages.yml` in the repository root.
6. Open Articles → create or edit an article.
7. Fill in title, date, language, category, excerpt, cover, YouTube ID, tags, published and body.
8. Save. Pages CMS commits the content to GitHub; GitHub Pages rebuilds the website.

Pages CMS edits files in the repository. It does not provide a separate database or a private server. Anyone with write permission to the repository can change the site, so protect your GitHub account with two-factor authentication.

## 5. Add YouTube videos

In the article editor, paste only the video ID into `YouTube video ID`.
Example: for `https://www.youtube.com/watch?v=AbCdEf12345`, enter `AbCdEf12345`.
Leave it blank if the article has no video.

## 6. Bilingual behavior

The language toggle switches the interface labels between English and Vietnamese. Each article also has a language field (`en` or `vi`) so visitors can identify its language.

Important: this starter does not automatically translate articles or create paired translated URLs. Publish a separate English and Vietnamese article when you want both full-language versions. Consider adding `translation_key` and reciprocal links if you later want paired translations.

## 7. SEO checklist

- Replace the site URL in `_config.yml` and `robots.txt`.
- Write a unique title and description for every article.
- Use descriptive image filenames and alt text in article content.
- Add original screenshots and explain compatibility/version details.
- Verify the site in Google Search Console, submit `https://YOUR-USERNAME.github.io/sitemap.xml`.
- Check `https://YOUR-USERNAME.github.io/feed.xml`.
- Do not expect instant indexing or traffic.

## 8. AdSense

The theme is prepared for AdSense but ads are deliberately disabled. Do not paste sample IDs or fake publisher records.

Before applying:
- Publish substantial, original and useful articles.
- Add real About, Contact and Privacy Policy information.
- Remove all sample/demo wording and replace the contact email.
- Ensure navigation works and the site is publicly accessible.
- Check Google's current publisher policies and eligibility.

If AdSense accepts your site, add the exact verification/ad snippet Google supplies inside `<head>` in `_layouts/default.html`. For ad units, place the exact code from AdSense in a suitable layout/include. Add the exact publisher record Google provides to a real `ads.txt` file at the site root.

A `github.io` subdomain is not guaranteed to be accepted. AdSense approval depends on Google's site verification and policy review. If the free subdomain cannot be added or verified in your account, you may need a domain you control. GitHub Pages supports custom domains too, but purchasing one is optional for the initial launch.

## 9. Important limitations

- GitHub Pages is static hosting. It does not run PHP, server-side Python, a database or custom server code.
- Pages CMS is a third-party hosted editor that writes files to your GitHub repository.
- GitHub Pages and Pages CMS are separate services. If Pages CMS is unavailable, you can still edit Markdown files in GitHub.
- This starter uses Jekyll and GitHub Pages' supported plugin set. Do not add a `.nojekyll` file: Jekyll must process the Liquid templates.
- The category and search pages are client-side filters; search is based on the generated `search.json`.

## Useful links

- GitHub Pages: https://docs.github.com/en/pages
- Pages CMS quick start: https://pagescms.org/docs/quick-start/
- Google AdSense eligibility: https://support.google.com/adsense/answer/9724
- Google Search Console: https://search.google.com/search-console
