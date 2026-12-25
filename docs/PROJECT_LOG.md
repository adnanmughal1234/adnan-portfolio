# Project Log: Adnan Portfolio

Is file mein portfolio par hone wala **har kaam** likha jata hai: kya badla, kyun badla, kahan badla, aur use kaise istemal karna hai.
Har naye task ke foran baad isi file mein nayi entry add hoti hai (sab se nayi entry sab se upar, "Kaam ki tareekh-war list" mein).

> Password, token ya koi bhi secret is file mein kabhi nahi likha jata. Repo public hai.
> Password aur login ka guide public repo mein nahi rakha jata. Us ki private copy sirf Adnan ke computer par hai.

---

## 1. Project ka khulasa

| Cheez | Detail |
| --- | --- |
| Live site | https://adnan-sqa.vercel.app |
| GitHub repo | `adnanmughal1234/adnan-portfolio` (public) |
| Hosting | Vercel (project `madnanportfolio`). `main` branch par push hote hi khud deploy hota hai |
| Admin panel | Address public file mein nahi likha jata (admin se badla ja sakta hai) |
| Tech | React (Create React App), Tailwind CSS, Vercel serverless functions (`/api`) |
| Content | `src/data/portfolio.json` (sara text, projects, experience, skills, theme) |

### Ye kaise chalta hai (short)

1. Aap admin panel mein content ya template badalte hain. Pehle sab kuch **draft** mein rehta hai aur saath **live preview** dikhta hai.
2. **Publish** dabane par admin `/api/save` ko bhejta hai. Wo GitHub par `portfolio.json` (aur upload ki gayi images) ka ek commit bana deta hai.
3. GitHub commit dekh kar Vercel nayi site build karke 1–2 minute mein live kar deta hai. Admin ke top bar par "Deploying…" aur phir "Live" dikhta hai.

### Vercel environment variables (sirf naam, value kabhi code mein nahi)

| Naam | Kaam |
| --- | --- |
| `ADMIN_PASSWORD` | Admin login ka password (recovery bhi isi se hoti hai) |
| `GITHUB_TOKEN` | Admin ko GitHub par publish karne ki ijazat (fine-grained token, sirf is repo par Contents: read/write) |
| `ADMIN_SECRET` | (optional) session signing ke liye extra secret |
| `ADMIN_TOTP_SECRET` | (optional) 2FA authenticator ke liye |

Ye values Vercel → Project → Settings → Environment Variables mein set hoti hain. Inhein kabhi chat ya code mein paste nahi karna.

---

## 2. Important files aur folders

| Path | Kya hai |
| --- | --- |
| `src/data/portfolio.json` | Sara content + theme settings (template, colors, favourites, switcher) |
| `src/App.js` | Public website. Template render karta hai + visitor "Switch theme" button |
| `src/PreviewApp.js` | Admin ke andar wala live preview (`/?preview=1`) |
| `src/templates/registry.js` | 25 templates ki list (naam, layout, default colors/fonts) |
| `src/templates/layouts/*.jsx` | 9 layouts: cosmic, stacked, bento, sidebar, terminal, ide, editorial, brutal, resume |
| `src/templates/shared/` | Sab templates ke common hisse: `TopNav.jsx` (navbar), `blocks.jsx` (sections, education graph) |
| `src/templates/shared/qa.jsx` | Automation cards, testing steps aur skill groups (sab templates ke liye) |
| `src/templates/TemplateSwitcher.jsx` + `switcher.css` | Visitors ke liye theme switch button |
| `src/templates/templates.css` | Templates ki common CSS (gradient text, animations) |
| `src/admin/` | Admin panel (React). `AdminApp.jsx` = top bar + layout, `panels/` = har section ka form |
| `src/admin/panels/Design.jsx` | Templates, favourites, visitor switcher settings, colors & fonts |
| `src/admin/panels/Content.jsx` | Hero, about, experience, education, projects, skills, automation waghera |
| `api/*.js` | Vercel serverless functions: `login`, `logout`, `session`, `gate`, `data`, `save`, `status`, `change-password`, `admin-path` |
| `api/_lib/core.js` | Admin ka backend logic (auth, GitHub commit, lockout) |
| `api/_lib/admin-auth.json` | Panel se badla gaya password aur admin address (sirf hash, asal value nahi) |
| `src/setupProxy.js` | Local computer par `/api` ko chalane ke liye |
| `vercel.json` | Routes, security headers, functions config |
| `README.md` | Setup, admin panel ka istemal, aam maslon ka hal (Roman Urdu) |
| `docs/PROJECT_LOG.md` | Yeh file |

---

## 3. Templates (25)

Cosmic 3D, Aurora Glass, Clean Minimal, Midnight Pro, Neon Cyber, Swiss Grid, Soft Clay, Mono Paper, Ocean Gradient,
Bento Dark, Bento Light, Bento Pastel, Split Slate, Split Paper, Split Sunset, Terminal Green, Retro Amber,
Code Editor, Code Editor Night, Editorial, Noir Luxe, Neo Brutal, Brutal Pop, Classic Resume, Modern CV.

- Template admin mein **Templates** se chuna jata hai. Content wohi rehta hai, sirf design badalta hai.
- Har template ke colors, fonts aur corners **Colors & fonts** se badle ja sakte hain.
- Kisi bhi template ko bina save kiye dekhna ho to: `https://adnan-sqa.vercel.app/?template=<id>` (jaise `?template=brutal`).

---

## 4. Kaam ki tareekh-war list (sab se naya upar)

### 2026-12-25: Skill cards barabar qataron mein
- **Request:** 10 skills hon to 5 aur 5, 12 hon to 6 aur 6, yani cards hamesha barabar qataron mein aayein.
- **Kiya:** Qatarein ab skills ki ginti ke hisab se khud banti hain. Computer par ek qatar mein zyada se zyada 6, tablet par 5 aur mobile par 3 cards aate hain. Ginti barabar taqseem na ho (jaise 11) to aakhri qatar beech mein aati hai. Toolkit ke groups bhi isi tarah set hote hain (jaise 4 groups hon to 2 aur 2).
- **Files:** `src/templates/shared/qa.jsx` (`skillGridStyle`, `groupColumns`), `src/index.css` (`.skill-grid`), `src/components/sections/Skills.jsx`, `src/templates/layouts/Stacked.jsx`.
- **Branch:** `feature/even-skill-rows`, Adnan ki ijazat se `main` mein merge hui.
- **Istemal:** Khud chalta hai. Admin mein skill add ya delete karein, qatarein khud set ho jati hain.

### 2026-12-25: Chota toolkit wapas aur admin ka purana data publish hona band
- **Request:** Chota "My testing toolkit" live site par nazar nahi aa raha tha.
- **Wajah:** Code push ho chuka tha, lekin 24 December ko admin panel se jo publish hua (868e5ff) us mein panel ke paas merge se pehle ka data tha. Panel poora data ek sath bhejta hai, is liye toolkit ke purane 7 groups wapas aa gaye.
- **Kiya:** Toolkit ke 3 chote groups wapas laye. About ki nayi line aur baqi sab data waise hi hai. Admin ab publish se pehle check karta hai ke site par is se naya data to nahi. Agar ho to kuch overwrite nahi hota: panel naya data le kar aap ki changes us ke upar laga deta hai aur dobara Publish karne ko kehta hai. Agar ek hi hissa dono jagah badla ho to panel poochta hai ke kaunsa version rakhna hai. "Restore" wala draft bhi ab isi tarah naye data par lagta hai.
- **Files:** `src/data/portfolio.json`, `api/_lib/core.js` (`assertFresh`, `baseSha`), `src/admin/AdminApp.jsx` (`catchUp`), `src/admin/utils.js` (`mergeEdits`), `src/admin/api.js`.
- **Branch:** `fix/admin-stale-publish`, Adnan ki ijazat se `main` mein merge hui.
- **Istemal:** Khud chalta hai. "This admin page is out of date" likha aaye to page refresh karke dobara Publish karein.

### 2026-12-24: Admin ki premium loading screen
- **Request:** Login ke baad jo sada "Loading" text aata tha us ki jagah proper loading. Pehla version (logo aur ghoomta ring) pasand nahi aaya, is liye premium loading banayi.
- **Kiya:** Ab login ke foran baad admin ka apna dhancha (top bar, sidebar, cards aur preview) halke blocks mein nazar aata hai, jin par naram si roshni guzarti hai. Data aate hi ye dhancha asli panel mein fade ho jata hai. Light, Blue aur Black teeno themes ke rang leta hai, aur mobile par preview wala hissa nahi dikhata. Admin khulte waqt session check par sirf upar aik patli chalti line aati hai. Jis computer par "reduce motion" on ho wahan harkat band rehti hai.
- **Files:** `src/admin/Loading.jsx` (`PanelSkeleton`, `OpeningScreen`), `src/admin/AdminApp.jsx`, `src/admin/admin.css` (`.adm-bone`, `.adm-skel`, rang `--a-bone`, `--a-bone-soft`, `--a-sheen`).
- **Branch:** `feature/admin-loading-screen`, Adnan ki ijazat se `main` mein merge hui.
- **Istemal:** Khud chalta hai, kuch karne ki zaroorat nahi. Sidebar ke groups ya pages kam zyada hon to `Loading.jsx` mein `SIDE_ROWS` bhi badlein taake dhancha asli panel se milta rahe.

### 2026-12-24: "Short name" field khatam ki
- **Request:** Admin ke Profile & hero mein se Short name wali field hatana.
- **Kiya:** Field aur us ka data dono hata diye. Terminal aur Code Editor templates ab poore naam ka aakhri lafz khud le lete hain (Muhammad Adnan se "Adnan"), is liye wahan kuch nahi badla.
- **Files:** `src/admin/panels/Content.jsx`, `src/data/portfolio.json`, `src/data/PortfolioContext.js` (`shortName`), `src/templates/layouts/Ide.jsx`, `src/templates/layouts/Terminal.jsx`.
- **Branch:** `feature/remove-short-name`, Adnan ki ijazat se `main` mein merge hui.
- **Istemal:** Admin → **Profile & hero → Full name** badlein, baqi jagah naam khud badal jata hai.

### 2026-12-24: Admin panel ke 3 themes (Light, Blue, Black)
- **Request:** Admin panel mein dark aur light theme ka option. Phir dark blue rang (Cosmic 3D template wala), aur aakhir mein settings mein teeno options: Black, Blue aur Light.
- **Kiya:** Sidebar ke Settings group mein naya page **Admin theme** hai jahan teeno themes choti tasveer ke sath nazar aate hain. Theme foran lagta hai, Publish ki zaroorat nahi, aur pasand usi browser mein yaad rehti hai. Shuru mein Light hota hai. Public website aur us ke templates par koi asar nahi. Sidebar mein Automation ka icon chip wala kar diya, aur selected tab ab bhare hue rang mein hai (Light mein kaala, Blue mein neela, Black mein teal) jis par text aur icon white hain. Sath hi tablet size par top bar ke buttons sirf icons kar diye, kyunke wahan Log out screen se bahar ja raha tha.
- **Files:** `src/admin/themes.js` (themes ki list), `src/admin/panels/Appearance.jsx`, `src/admin/AdminApp.jsx`, `src/admin/admin.css` (rang `[data-admin-theme="blue"]` aur `[data-admin-theme="black"]` mein).
- **Branch:** `feature/admin-dark-mode`, Adnan ki ijazat se `main` mein merge hui.
- **Istemal:** Admin → **Settings → Admin theme** se chunein. Top bar aur login page ka chand / sooraj wala button bhi bari bari Light, Blue, Black karta hai. Admin mein naya rang chahiye ho to seedha hex na likhein, `admin.css` ke `--a-*` variables istemal karein taake teeno themes theek rahein.

### 2026-12-24: Admin panel ka professional look
- **Request:** Admin panel ke emoji icons achay nahi lag rahe the aur panel AI ka banaya hua lagta tha. Isay premium aur professional banana.
- **Kiya:**
  - Saare emoji hata diye. Ab har jagah aik hi outline icon set (Feather, `react-icons/fi`) hai: sidebar, top bar, status, lists, buttons, favourites aur messages.
  - Jamni (purple) rang aur gradient logo ki jagah saada look: white aur grey background, kaale main buttons, aik teal accent aur "MA" logo. Admin ka tab icon bhi isi mutabiq badla.
  - Sidebar 3 groups mein hai: Design, Content, Settings. Har page ke title ke neeche aik line batati hai ke wahan kya hota hai.
  - Deploy status ab ghoomne wale loader icon ke sath aata hai. Password form ke khanon ke darmiyan jagah theek ki.
- **Files:** `src/admin/AdminApp.jsx`, `src/admin/admin.css`, `src/admin/fields.jsx`, `src/admin/panels/Content.jsx`, `src/admin/panels/Design.jsx`, `public/icons/admin*`.
- **Branch:** `feature/admin-premium-ui`, Adnan ki ijazat se `main` mein merge hui.
- **Istemal:** Sab kuch pehle ki tarah hi chalta hai, sirf look badla hai. Naya admin page add karna ho to `AdminApp.jsx` ke `PANEL_GROUPS` mein likhein aur icon `react-icons/fi` se hi lein. Rang `admin.css` ke shuru mein `--a-*` variables se badalte hain.

### 2026-12-24: Skills section chota kiya
- **Request:** Skills section mein bohat zyada data aur bohat baray cards lag rahe the. Phir kaha ke toolkit thora sa wapas aaye, sirf zaroori cheezein jo upar cards mein nahi hain, aur section lamba na ho.
- **Kiya:** Skill cards chote kiye: computer par 6 aur mobile par 3 ek qatar mein. "My testing toolkit" ke 7 baray cards ki jagah ab ek patli patti hai jis mein 3 groups hain: Testing types, QA documentation, Tools & process. Jo cheezein cards ya Automation section mein pehle se hain (Java, API, Performance, Android, iOS, Postman, JMeter, Selenium) wo toolkit se nikaal di hain.
- **Files:** `src/data/portfolio.json` (`skillGroups`, `skillsSection.showGroups`), `src/components/sections/Skills.jsx`, `src/components/cards/SkillCard.jsx`, `src/templates/shared/qa.jsx`, `src/templates/layouts/*`, `src/templates/templates.css`, `src/index.css`, `src/admin/panels/Content.jsx`.
- **Branch:** `feature/compact-skills`, Adnan ki ijazat se `main` mein merge.
- **Istemal:** Admin → **Skills → Skill groups** se cheezein add ya kam karein. Patti poori hide karni ho to **Show skill groups on the site** off karein, data save rehta hai. 3 chote groups sab se achay lagte hain.

### 2026-12-24: Navbar se Automation link hide kiya
- **Request:** Navbar lambi lag rahi thi, us mein se Automation hide karna.
- **Kiya:** Automation ka link sab templates ke menu se (computer aur mobile) hat gaya. Automation section page par waise hi hai. Us section par scroll karte waqt menu mein **Skills** highlight rehta hai.
- **Files:** `src/data/portfolio.json` (`menu.automation: false`), `src/data/PortfolioContext.js`, `src/hooks/useActiveSection.js`, `src/admin/panels/Content.jsx`.
- **Branch:** `feature/nav-hide-automation`, Adnan ki ijazat se `main` mein merge hui.
- **Istemal:** Admin → **Sections & SEO → Show / hide menu links** se koi bhi link hide ya wapas show karein. Poora section hatana ho to us ke upar wala **Show / hide sections** istemal karein.

### 2026-12-23: "My testing toolkit" ka naya design
- **Request:** Skills ke neeche wala toolkit section bohat simple lag raha tha, us ka UI behtar karna.
- **Kiya:** Sada headings aur pills ki jagah icon wale cards banaye. Pehla group (Testing types) poori chaurai ka bara card hai, baqi 3-3 ki qataron mein hain. Groups kam ya zyada hon to aakhri cards khud phail kar khali jagah bhar dete hain. Content wohi hai.
- **Kahan:** Cosmic aur baqi sab card wale templates mein, har template ke apne rangon mein. Terminal aur CV templates mein sada list hi rakhi, kyunke wahan wohi munasib hai.
- **Files:** `src/components/sections/Skills.jsx`, `src/templates/shared/qa.jsx`, `src/index.css`, `src/templates/templates.css`, `src/components/ui/Icon.jsx`, `src/admin/panels/Content.jsx`, `src/data/portfolio.json` (har group ka `icon`).
- **Branch:** `feature/toolkit-design`, Adnan ki ijazat se `main` mein merge hui.
- **Istemal:** Admin → **Skills → Skill groups** mein har group ka icon, naam aur skills badlein. Jo group sab se upar ho wohi bara card banta hai.

### 2026-12-23: Resume ki maloomat aur Automation section
- **Request:** Resume ki jo zaroori maloomat portfolio mein nahi thi wo add karna, portfolio ko professional banana, aur automation se related cheezein add karna.
- **Kiya:**
  - Naya **Automation** section: 3 cards (Selenium WebDriver + Java regression automation, Postman API testing, JMeter load testing) aur release testing ke 6 steps. Menu mein bhi "Automation" aa gaya.
  - Skills ke neeche **My testing toolkit**: testing types, automation, API & performance, QA documentation, defect tools, platforms, methodology.
  - Resume ke 5 projects add kiye: DealRevs, Eat & Repeat, The Beauty World, Fitness App, IMED. Resume wale projects list mein upar hain. BeeWell aur Vehicle Report ki detail resume ke mutabiq poori ki.
  - Intro, About aur Google description resume ki summary ke mutabiq dobara likhe. Headline Adnan ke kehne par "I'm a Software Quality Assurance Engineer." rakhi.
  - Cosmic template: project card par ab description aur platforms hamesha nazar aate hain, About mein numbers bhi hain. Tablet size par menu chhota kiya taake screen se bahar na jaye.
  - Jis project ka screenshot na ho wahan naam wali saaf tile dikhti hai.
  - Neo Brutal, Brutal Pop aur Split templates mein mobile par bara naam aur headings screen se bahar kat rahe the, unka size theek kiya.
- **Kaise chalta hai:** Sara data `src/data/portfolio.json` mein hai (`automation`, `skillGroups`, `skillsSection.groupsTitle`, `sections.automation`, `nav.automation`). 25 ke 25 templates wahin se parhte hain.
- **Files:** `src/data/portfolio.json`, `src/templates/shared/qa.jsx`, `src/components/sections/Automation.jsx`, `src/components/ui/ProjectShot.jsx`, `src/components/cards/ProjectCard.jsx`, `src/templates/layouts/*.jsx`, `src/admin/panels/Content.jsx`, `public/images/projects/`.
- **Branch:** `feature/resume-content-automation`, Adnan ki ijazat se `main` mein merge hui.
- **Istemal:** Admin → **Automation** mein cards aur steps badlein. Admin → **Skills** mein neeche "Skill groups". Admin → **Projects** mein Fitness App aur IMED ka screenshot upload karein. Section chhupana ho to **Sections & SEO → Show / hide sections**.

### 2026-12-23: README se private admin maloomat hatayi
- **Request:** README check karke wo maloomat hatana jo public nahi honi chahiye.
- **Kiya:** Admin login aur security ki tafseel README se hatayi. Is log se bhi admin ki private maloomat hatayi. Content edit karna, templates, setup aur aam maslon ka hal wahin hai.
- **Files:** `README.md`, `docs/PROJECT_LOG.md`.
- **Istemal:** Password aur login ke steps ab private guide mein dekhein, jo sirf Adnan ke computer par hai aur git mein shamil nahi. README mein aisi tafseel dobara na likhein.

### 2026-12-19: "Switch theme" button ka icon badla
- **Request:** Switch theme button ka icon change karna.
- **Kiya:** Purana swatch icon hata kar ek saaf, professional **layout (Feather)** line icon lagaya, jo site ke baqi icons se match karta hai. (Pehle palette try kiya, pasand nahi aaya.)
- **File:** `src/templates/TemplateSwitcher.jsx` (`FiLayout` from `react-icons/fi`).

### 2026-12-19: Har kaam ka documentation (yeh file)
- **Request:** Ab tak ke sare kaam ki proper MD documentation, aur aage har task ke baad isi mein entry.
- **Kiya:** `docs/PROJECT_LOG.md` banayi. Is mein project ka khulasa, files ka naqsha, templates, aur har kaam ki tareekh-war list hai.
- **Rule:** Har naye task ke foran baad yahan entry add hogi.

### 2026-12-19: "Switch theme" button ka text admin se editable
- **Request:** Button par "Designs" ki jagah koi aur text.
- **Kiya:** Default text **"Switch theme"** kar diya. Admin mein **Templates → Visitor design switcher → Button text** field add ki. Khaali chhodne par "Switch theme" dikhta hai.
- **Files:** `src/templates/TemplateSwitcher.jsx`, `src/admin/panels/Design.jsx`.
- **Commit:** `de1b525`

### 2026-12-19: Hero text cut, education graph, admin mobile, visitor template switcher
1. **"Engineer" ke neeche text cut:** gradient headline mein "g" jaise huroof ka neeche wala hissa kat raha tha. `.t-grad-text` ko neeche thori extra jagah di (`templates.css`). Har template par theek.
2. **University card ki khaali jagah:** education card mein **"Academic journey"** graph add kiya. Har saal ka bar upar barhta hai, "N years · Completed / In progress" likha aata hai, aur graph card ki khaali jagah bhar deta hai. Admin **Experience → Education** mein do optional fields: **Grade / CGPA** (`3.4 / 4` ya `85%`, gol progress ring banta hai) aur **Key courses** (tags). Files: `shared/blocks.jsx` (`EduGraph`), `layouts/Stacked.jsx`, `layouts/Brutal.jsx`, `admin/panels/Content.jsx`.
3. **Admin mobile par Publish/Log out nahi dikh rahe the:** top bar phone par ab sirf icons dikhata hai (👁 preview, ↺ discard, 🚀 Publish, log out), is liye sab buttons screen par fit hote hain. Files: `admin/AdminApp.jsx`, `admin/admin.css`.
4. **Visitors ke liye template switcher:** website par neeche right corner mein button. Visitor aap ka main template (Default) aur 5 tak favourites try kar sakta hai. Sirf preview hai, kuch save nahi hota, reload par main template wapas. Admin mein **Templates → Visitor design switcher**: on/off, aur template card par ☆ star = favourite (max 5). Data `portfolio.json` → `theme.switcher` (`enabled`, `favorites`, `label`). Files: `templates/TemplateSwitcher.jsx`, `templates/switcher.css`, `App.js`, `PreviewApp.js`, `admin/panels/Design.jsx`.
- **Commit:** `5821e7e`
- **Istemal:** Admin → Templates → switcher on karein → templates par ☆ lagayein → Publish.

### 2026-12-19: Logout par confirmation
- Admin mein Log out dabane par "Log out?" confirmation box aata hai (Cancel / Log out). File: `admin/AdminApp.jsx`. Commit `a82fa05`.

### 2026-12-19: Navbar se "Adnan." logo hataya aur khaali jagah theek ki
- Har template ke navbar se left side wala "Adnan." naam hataya, "Home" link add kiya.
- Phir "Home" ke left par bachi hui khaali jagah hatayi. Ab links aur Resume button beech mein saath saath hain. File: `templates/shared/TopNav.jsx` aur layouts. Commits `48de4d6`, `d476510`.

### 2026-12-18: Vercel par admin ke environment variables
- `ADMIN_PASSWORD` aur `GITHUB_TOKEN` Vercel par set kiye (aap ne khud script chala kar; values kabhi chat ya code mein nahi aayin). Phir redeploy. Admin se Publish ab seedha GitHub → Vercel jata hai.

### 2026-12-18: README mein password guide
- README mein Roman Urdu mein step-by-step guide: local/live password set karna, admin se badalna, bhool jane par recovery, 2FA, admin address badalna/reset, lockout. Commit `c0453c6`.

### 2026-12-18: Admin se password badalna
- Admin → **Sections & SEO** mein old password, new password aur confirm fields. Galat old password par change nahi hota. Naya password hash (scrypt) ki shakal mein `api/_lib/admin-auth.json` mein jata hai. Agar Vercel ka `ADMIN_PASSWORD` badla jaye to panel wala password khud ignore ho jata hai (yahi recovery ka rasta hai). Commit `3e54598`.

### 2026-12-18: Favicon
- React ka icon hata kar "MA" monogram favicon lagaya. Admin panel ka apna alag icon. Favicon admin se bhi badla ja sakta hai. Commit `4c433d4`.

### 2026-12-18: Eye icons
- Login aur admin settings mein password aur admin address fields par 👁 show/hide button. Commit `554462b`.

### 2026-12-18: Admin address aur logout icon
- Admin address set kiya. Admin → **Sections & SEO → Admin address** se badla ja sakta hai. Logout ka naya icon. Commit `c691b92`.

### 2026-12-18: Admin security
- Admin sirf khufia address par khulta hai, httpOnly session cookie, 5 ghalat koshishon par 15 minute lockout, optional 2FA (authenticator app), security headers. Commit `99acbba`.

### 2026-12-18: Admin panel aur 25 templates
- Poora admin panel: content edit, images upload, live preview (desktop/tablet/mobile), draft/discard, Publish → GitHub commit → Vercel deploy status.
- 25 templates (9 layouts), har template ke colors/fonts customize. Commit `f2a7340`.

### 2026-12-18: Performance, refactor aur navbar redesign
- Code ko config-driven components mein refactor kiya, performance behtar ki, UI polish. Navbar ko glass pill design, icons, active highlight, resume button aur scroll progress diya. Commits `efa92da`, `06d4c72`, `4d76f0b`.

### Is se pehle
- Portfolio ki shuruat, resume, skills, city aur mobile navbar ke updates (commits `e50b990` se `d86a0a8` tak).

---

## 5. Kaam karne ke qaide (har task par)

1. Har request ke liye **nayi branch** (`feature/...` ya `docs/...`).
2. Local par test (`npm start`, port 3001), phir `CI=false npm run build`.
3. Merge/push se **pehle aap se poochha jata hai**.
4. Merge ke baad live site check ki jati hai.
5. **Is file mein foran entry** add hoti hai.
6. Koi secret (password, token) code, README ya is file mein nahi likha jata.
