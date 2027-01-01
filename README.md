# English Pathways by Noha Basyouni

A free B1 → C1 English self-study website based on the *English Pathways B1–C1 Study Plan* by Hamsa Abbas.
It is a plain static site (no build step, no accounts). Learners' progress is saved in their own browser.

## Put it online with GitHub Pages (one time, about 5 minutes)

1. Sign in at github.com and click **+ → New repository**.
2. Name it `english-pathways`, choose **Public**, and click **Create repository**.
3. On the new page click **uploading an existing file**. Drag in *all* the files and the `clips` folder from this zip
   (index.html, style.css, content.js, app.js, README.md, LICENSE-EnglishMap.txt, clips). Click **Commit changes**.
4. Go to **Settings → Pages**. Under *Branch* choose `main` and `/ (root)`, then **Save**.
5. After about a minute your site is live at `https://YOUR-USERNAME.github.io/english-pathways/`.

## How to edit the website

Everything you will want to change is in **content.js**:

| To change… | Edit this part of content.js |
|---|---|
| Site name, your name, study plan credit, hero text | `SITE` |
| This week's challenge / announcement | `TEACHER_CORNER` |
| Placement test link (EF SET) on the “Where do I start?” page | `PLACEMENT_TEST` |
| Daily tips | `TIPS` |
| The 24 weeks, can-do lists, speaking topics | `ZONES` |
| The 30-minute routine | `DAILY_KIT` |
| AI prompts, sorted by skill, each with a level (words in [brackets] become fill-in boxes) | `PROMPTS` |
| The 5 rules and the “Which prompts for my level?” guide | `PROMPT_RULES`, `PROMPT_LEVELS` |
| Websites, apps, YouTube channels | `TOOLKIT`, `VIDEO_LIBRARY` |
| Pronunciation sounds and word pairs | `PRONUNCIATION` |
| Shadowing clips | `CLIPS` (upload an .mp3 into `clips/` first) |

On GitHub: open `content.js`, click the ✏️ pencil, edit, then **Commit changes**. The site updates in about a minute.

Tips: keep text inside "double quotes", keep the commas between items, and use ’ or “ ” for quote marks inside text.
If the page goes blank after an edit, a comma or quote is usually missing. Undo from the file's **History**.

Colours live at the top of `style.css` (`--brand`, `--blue`, `--navy`, …).

## Credits

- Practice clips: excerpts from VOA Learning English “Let's Learn English” (https://learningenglish.voanews.com, see https://learningenglish.voanews.com/p/6861.html).
- Parts adapted from EnglishMap by Sharief Abdelmonem and contributors, MIT License (see LICENSE-EnglishMap.txt).

- Prompts by Hossam Özil, Learnology: the AI prompts marked with this name, the 5 rules and the level guide, from the “AI Study Prompt Library”, shared with permission.

## Student accounts (sign up / sign in) with Firebase

The Sign up / Sign in buttons appear once Firebase is connected. Students can sign up with email or Google, and their progress follows them to any device.

1. Go to https://console.firebase.google.com and click **Create a project** (name it `english-pathways`, Google Analytics can be off).
2. **Build → Authentication → Get started**. Enable **Email/Password** and **Google**.
3. In Authentication → **Settings → Authorized domains**, click **Add domain** and add `nohabasuni1234.github.io`.
4. **Build → Firestore Database → Create database** (production mode, any location). Open the **Rules** tab, replace everything with the rules below, and click **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

5. Click the ⚙️ **Project settings → Your apps → </> (Web)**, give it a nickname, and **Register app**. Copy the `apiKey`, `authDomain`, `projectId` and `appId` values into `FIREBASE` at the top of `content.js`. (These values are meant to be public; the rules above keep each student's data private.)

To see who has signed up: Firebase console → **Authentication → Users**. Each student's progress is in **Firestore → users**.
