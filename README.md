# English Pathways by Noha Basyouni

A free B1 → C1 English self-study website based on the *English Pathways B1–C1 Study Plan*.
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
| Site name, your name, hero text | `SITE` |
| This week's challenge / announcement | `TEACHER_CORNER` |
| Daily tips | `TIPS` |
| The 24 weeks, can-do lists, speaking topics | `ZONES` |
| The 30-minute routine | `DAILY_KIT` |
| AI prompts (words in [brackets] become fill-in boxes) | `PROMPTS` |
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
