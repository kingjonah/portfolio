# Hosting setup: Cloudflare Pages, built on GitHub

How the site gets online. GitHub builds the site each time you push to `main` and hands the finished pages to Cloudflare, which serves them for free. This sets up the staging address only: a `pages.dev` address for checking the site. jonahking.com is not touched; switching the domain is a separate step, later, from its own instructions.

The build file is `.github/workflows/deploy.yml`. It needs two values from your Cloudflare account, saved as secrets in GitHub. Never paste them into a chat or a file in the repo.

## 1. Create the Cloudflare account (about 5 minutes)

1. Go to https://dash.cloudflare.com/sign-up and sign up with the email you want the site under. The free plan needs no card.
2. Confirm your email.

## 2. Copy your Account ID

1. In the Cloudflare dashboard, open **Workers & Pages** in the left menu.
2. The **Account ID** is shown on the right of that page. Copy it somewhere temporary.

## 3. Create an API token

1. Click your profile icon (top right), then **My Profile**, then **API Tokens**.
2. Click **Create Token**, then **Create Custom Token** (at the bottom, "Get started").
3. Name it `GitHub deploy`.
4. Under **Permissions**, choose **Account**, then **Cloudflare Pages**, then **Edit**.
5. Under **Account Resources**, choose **Include** and your account.
6. Click **Continue to summary**, then **Create Token**.
7. Copy the token now: Cloudflare shows it only once.

## 4. Add both values to GitHub

1. Open https://github.com/kingjonah/portfolio and go to **Settings**, then **Secrets and variables**, then **Actions**.
2. Click **New repository secret**. Name: `CLOUDFLARE_API_TOKEN`. Secret: the token from step 3. Save.
3. Click **New repository secret** again. Name: `CLOUDFLARE_ACCOUNT_ID`. Secret: the Account ID from step 2. Save.
4. Delete the temporary copies.

## 5. Run the first deploy

1. In the repo, open the **Actions** tab, choose **Deploy to Cloudflare Pages**, and click **Run workflow**. (Any push to `main` also starts it.)
2. The first run takes about 20 to 30 minutes, mostly processing images. Later runs are quicker, because processed images are kept between runs.
3. A green tick means it worked. A red cross: open it and send Claude the last lines of the log.

## 6. Find the address

In Cloudflare, open **Workers & Pages**, then the **jonahking** project. The address is shown at the top, usually `https://jonahking.pages.dev`.

## Good to know

- **Who can see it.** Anyone with the address can open it. Search engines are told not to list it (every page carries `noindex`), and it shows drafts. To limit it to people you choose, Cloudflare Access (free for up to 50 people) can put an email login in front of it. Ask Claude to set that up.
- **Updating.** Push to `main` and the address updates a few minutes later.
- **Limits.** Free plan: unlimited traffic, 500 deploys a month, 20,000 files and 25 MB a file. The site is about 2,300 files and 215 MB.
- **Launch.** Pointing jonahking.com here needs your yes and changes only the website records, never the email (MX and TXT) records. It happens on a different day from any email change, and not while you are travelling.
