[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://raw.githubusercontent.com/StartBootstrap/startbootstrap-resume/master/LICENSE)
[![npm version](https://img.shields.io/npm/v/startbootstrap-resume.svg)](https://www.npmjs.com/package/startbootstrap-resume)

# 💼 David Gilberto Rodríguez Acosta – Business Intelligence & Data Engineer

Welcome to my interactive CV! This page showcases my experience, skills, and passion for transforming data into strategic insights that drive business value.

🚀 **About Me**  
I'm a Business Intelligence professional with over 12 years of experience in data analysis, ETL processes, data modeling, and reporting. I’ve worked across multiple industries, leading end-to-end BI projects and delivering solutions that enable data-driven decision-making.

🔍 **What You’ll Find Here**
- My professional summary and core competencies
- Highlights of key BI tools and technologies I’ve worked with
- Projects involving DataStage, Cognos, Power BI, Tableau, and more
- A modern, responsive design focused on accessibility and clarity

📊 **Tech Highlights**
- BI & Analytics: Power BI, Tableau, Cognos, AWS QuickSight  
- ETL Tools: IBM DataStage, Oracle Warehouse Builder, Kettle (Pentaho)  
- Databases: SQL Server, Oracle, Redshift, DB2, MongoDB  
- Methodologies: Agile / Scrum, ITIL, COBIT

🌐 **Visit the Live CV**  
👉 [View CV Website](https://dathos1984.github.io/resume/)

---

## 🎯 CV Versions (share one link per application)

The site has three independent CV versions, one page per profile. Share the link that matches each application:

| Version | Page | PDF |
|---|---|---|
| Data & BI Engineer | `index.html` | `assets/cv/cv_data_bi_engineer.pdf` |
| BI Leader | `bi-leader.html` | `assets/cv/cv_bi_leader.pdf` |
| Senior Data Engineer | `data-engineer.html` | `assets/cv/cv_data_engineer.pdf` |

Each page has its own About, Experience, and Skills sections tailored to the profile, plus a PDF icon in the About section linking to that version's CV.

### 🔒 Admin controls (hidden by default)

The sidebar contains two admin-only controls that are **hidden for regular visitors**:

- **Profile switcher** — buttons to jump between the three CV versions
- **Download PDF** — direct download of that version's PDF

They only appear when the URL includes the `?preview=1` parameter:

```
index.html?preview=1
bi-leader.html?preview=1
data-engineer.html?preview=1
```

This is implemented in `src/js/scripts.js`: any element with the class `admin-only` is hidden unless `?preview=1` is present in the URL. It is a visual toggle (not real security) — appropriate for a static GitHub Pages site.

---

Feel free to connect with me for opportunities, collaborations, or just to talk data!  
📫 **Email:** uddavidro@gmail.com  
📍 **Location:** Colombia  
📱 **LinkedIn:** [linkedin.com/in/davidgilbertorodriguez](https://www.linkedin.com/in/dgra/)

---

🧠 *“Data is the new oil, but insight is the engine.”*  


<details>
  <summary>📄 About This Repository</summary>

# About
## Usage to create the HTML Resume

Run `npm install` and then run `npm start` which will open up a preview of the template in your default browser, watch for changes to core template files, and live reload the browser when changes are saved. You can view the `package.json` file to see which scripts are included.

for change the html content update the file `src\pug\index.pug`

### npm Scripts

- `npm run build` builds the project - this builds assets, HTML, JS, and CSS into `docs`
- `npm run build:assets` copies the files in the `src/assets/` directory into `docs`
- `npm run build:pug` compiles the Pug located in the `src/pug/` directory into `docs`
- `npm run build:scripts` brings the `src/js/scripts.js` file into `docs`
- `npm run build:scss` compiles the SCSS files located in the `src/scss/` directory into `docs`
- `npm run clean` deletes the `docs` directory to prepare for rebuilding the project
- `npm run start:debug` runs the project in debug mode
- `npm start` or `npm run start` runs the project, launches a live preview in your default browser, and watches for changes made to files in `src`

You must have npm installed in order to use this build environment.

## Usage to create LaTeX Resume
### xelatex scripts
- Each CV variant lives in its own folder under `awesome_cv_latex\src\variants\` (`bi-leader`, `data-bi-engineer`, `data-engineer`)
- `cd awesome_cv_latex\src\variants\<variant> && xelatex cv.tex` builds that variant's PDF into its own folder
- `make variants` (from `awesome_cv_latex`) builds all variant PDFs

## Credits

[**Start Bootstrap - Resume**](https://github.com/StartBootstrap/startbootstrap-resume) is a resume and CV theme for [Bootstrap](https://getbootstrap.com/) created by [Start Bootstrap](https://startbootstrap.com/). This theme features a fixed sidebar with content sections to build a simple, yet elegant resume.

[**Awesome-CV**](https://github.com/posquit0/Awesome-CV) is LaTeX template for your outstanding job application

</details>
