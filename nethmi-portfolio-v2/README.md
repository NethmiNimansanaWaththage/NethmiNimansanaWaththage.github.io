# Nethmi Nimansana: portfolio

A single-page site (HTML, CSS, JavaScript) with light and dark mode. No build step.
Everything you will edit lives in **`js/data.js`**.

## Publish on GitHub Pages
1. Create a repository. Name it `<your-username>.github.io` to get `https://<your-username>.github.io/`.
2. Upload everything in this folder (keep the folders as they are).
3. Repository **Settings > Pages > Deploy from a branch > main / (root) > Save**.
4. Wait a minute, then open your link. Test on the live link, not by double-clicking the file.

## Make the contact form work (email + Google Sheet)
**Email (Web3Forms, free):**
1. Go to https://web3forms.com, enter your email, and copy the access key they send you.
2. In `js/data.js`, replace `PASTE_YOUR_WEB3FORMS_ACCESS_KEY` with that key.

**Google Sheet (your Apps Script):**
1. Open the Sheet > **Extensions > Apps Script**. Replace the code with `google-apps-script.gs`.
2. Pick the function **`authorizeEmail`** in the toolbar, click **Run**, and click **Allow**. This is the step that was missing before, so Google never let the script send email.
3. **Deploy > Manage deployments > pencil > Version: New version > Deploy**. The URL stays the same.
4. Column F in the Sheet now says `sent` or shows the exact email error.

The form saves to the Sheet and emails you through Web3Forms, so you still get messages if one of them fails.

## Fill in your details (all in `js/data.js`)
- `LINKS`: your WhatsApp, LinkedIn, Instagram, Facebook and GitHub URLs. Empty ones stay hidden.
- `PROJECTS`: your nine projects and their links are already in. Screenshots go in `assets/projects/`, named: `unilearn`, `unifind`, `taskflow`, `lifelink`, `flood-aid`, `jobme`, `scam-detector`, `meowsical`, `data-science` (all `.jpg`). Clicking a card opens a detail pop-up.
- `CERTS`: paste each certificate link into `url`. Optional image: `assets/certs/<id>.jpg`.
- `MEMBERSHIPS`: your societies and volunteering. Copy the object to add more.
- `BLOG`: put the link to IT with niko in `url`. Add posts to `posts` if you want cards for them.
- `JOURNEY`, `SKILLS`: edit the text and lists.
- Replace `assets/Nethmi_Nimansana_CV.pdf` with your CV (same file name).
- Your photo is `assets/nethmi-photo.jpg`. Keep your own photo file there.
