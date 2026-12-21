# How to update and deploy this portfolio (no coding needed)

This guide covers everything you need to keep the portfolio live: the website, the two dashboards and the template repos. All of it runs on **GitHub Pages**, which is free and needs no server.

## What lives where

| Page | Repo | Live address |
|---|---|---|
| Portfolio site | `connectankitpatel1999-ap.github.io` | https://connectankitpatel1999-ap.github.io |
| AI chat → cost RCA dashboard | `ai-chat-cost-rca-dashboard` | https://connectankitpatel1999-ap.github.io/ai-chat-cost-rca-dashboard/ |
| Artist productivity dashboard | `artist-productivity-cost-dashboard` | https://connectankitpatel1999-ap.github.io/artist-productivity-cost-dashboard/ |
| GitHub profile page | `connectankitpatel1999-ap` | https://github.com/connectankitpatel1999-ap |

## 1. Change text on the website

1. Sign in to GitHub and open the `connectankitpatel1999-ap.github.io` repo.
2. Click **index.html**, then the **pencil icon** (Edit) at the top right.
3. Press **Ctrl+F** (Cmd+F on Mac) to find the text you want, and change it. Only change the words between `>` and `<`.
4. Click **Commit changes…**, then **Commit changes**.
5. Wait 1–2 minutes and refresh the live site. If you still see the old version, press **Ctrl+Shift+R** to clear the cache.

## 2. Replace files in a repo (for example, new dashboard data)

1. Open the repo, then the folder the file is in (for example `data`).
2. Click **Add file → Upload files**.
3. Drag the new files in. Files with the same name replace the old ones.
   Tip: drag **files**, not folders. To upload into a folder, open that folder first.
4. Click **Commit changes**.

## 3. Publish a brand-new repo as a website

1. Click **+ → New repository**. Type the name, choose **Public**, and click **Create repository**.
2. Click **creating a new file**. Name it `README.md`, type one line, and commit. (The upload page only appears once a repo has a file.)
3. Use **Add file → Upload files** to add the rest.
4. Go to **Settings → Pages**. Under *Branch*, choose **main** and **/ (root)**, then click **Save**.
5. After about a minute, the page is live at `https://connectankitpatel1999-ap.github.io/<repo-name>/`.

## 4. Check a deploy worked

- Open the repo's **Actions** tab. A green tick on *pages build and deployment* means the site is live. A yellow dot means it's still building, so wait a minute.
- A **404** right after uploading usually just means the build hasn't finished.
- A dashboard that shows headings but no numbers is missing `data/data.js`. Check the `data` folder in the repo.

## 5. Pin your best repos on your profile

On your GitHub profile page, click **Customize your pins** and tick the two dashboards and `analytics-engineering-patterns`.

## Rules to keep it safe

- Never upload a `.env` file, a password, an API key or a real webhook URL. The repos use dummy values such as `https://hooks.slack.com/services/XXX/YYY/ZZZ`.
- Keep every dataset synthetic, and keep the label *"Synthetic Demo Data — recreated for portfolio demonstration."*
- No employer names for clients, tools or internal URLs, and no real show IDs, in any file.
