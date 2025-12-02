# Deployment Guide for Your Portfolio

Since your portfolio is a static website (HTML, CSS, JS), you have several free and easy options to host it.

## Option 1: Netlify (Easiest & Fastest)
**Best for:** Getting it online in 30 seconds without using code commands.

1.  **Go to** [Netlify Drop](https://app.netlify.com/drop).
2.  **Open your file explorer** on your computer.
3.  **Locate your project folder**: `c:\Users\HEMANTH\OneDrive\文档\Desktop\my project folders\portfolio`
4.  **Drag and drop** the entire `portfolio` folder onto the Netlify page.
5.  **Wait a few seconds**, and Netlify will give you a live URL (e.g., `random-name-1234.netlify.app`).
6.  **Rename your site:**
    *   Sign up/Log in to Netlify (free).
    *   Go to "Site Settings" > "Change site name".
    *   Change it to something like `hemanth-portfolio.netlify.app`.

## Option 2: GitHub Pages (Professional)
**Best for:** Developers. It shows you know how to use Git.

1.  **Create a Repository:**
    *   Go to [GitHub.com](https://github.com) and create a new repository (e.g., `my-portfolio`).
2.  **Upload Files:**
    *   You can upload your files via the web interface OR use Git commands if you have Git installed:
        ```bash
        git init
        git add .
        git commit -m "Initial commit"
        git branch -M main
        git remote add origin <YOUR_GITHUB_REPO_URL>
        git push -u origin main
        ```
3.  **Activate Pages:**
    *   Go to your repository **Settings**.
    *   Click on **Pages** (on the left sidebar).
    *   Under "Source", select **Deploy from a branch**.
    *   Select **main** (or master) branch and click **Save**.
4.  **Done!** Your site will be live at `https://<your-username>.github.io/my-portfolio/`.

## Option 3: Vercel
Similar to Netlify but very popular in the React/Next.js community.

1.  Go to [Vercel.com](https://vercel.com) and sign up.
2.  Install Vercel CLI (`npm i -g vercel`) OR import your GitHub repository.
3.  Follow the prompts to deploy.

---

### Important Note on Email
Your contact form uses `mailto:hemanthanguru19@gmail.com`. This works on all hosting platforms because it relies on the user's computer, not a server. You don't need to change anything!
