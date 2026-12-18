# Adnan Portfolio

React aur Tailwind CSS mein banaya gaya personal portfolio website.

## Zaroori cheezein

Project chalane se pehle ye cheezein install honi chahiye:

- [Node.js](https://nodejs.org/) version 18 ya us se naya
- npm (Node.js ke sath aa jata hai)
- Git

Installation check karne ke liye:

```powershell
node --version
npm --version
git --version
```

## Project download karein

```powershell
git clone https://github.com/adnanmughal1234/adnan-portfolio.git
cd adnan-portfolio
```

Agar project already download hai, to project folder mein terminal ya PowerShell kholen aur `cd` se us folder mein jayein.

## Dependencies install karein

Project ke andar ye command run karein:

```powershell
npm install
```

Project mein `package-lock.json` mojood hai. Is ke bajaye `npm ci` bhi use kiya ja sakta hai:

```powershell
npm ci
```

## Admin panel (khufia URL)

Website ka saara content ab admin panel se change hota hai. Code chhune ki zaroorat nahi.

- Admin panel ka default address `/admin-adnan` hai, maslan `https://adnan-sqa.vercel.app/admin-adnan`. `/admin` ya koi aur ghalat address sirf normal website dikhata hai.
- Address badalna ho to admin mein **Sections & SEO → Admin address** mein naya address likhein aur password se confirm karein. Live site par naya address 1–2 minute (Vercel deploy) baad chalta hai; tab tak purana chalta rehta hai.
- Password daalein (jo aap ne Vercel mein `ADMIN_PASSWORD` rakha hai) aur Authenticator app ka 6 digit code
- Left side se section chunein: Templates, Colors & fonts, Profile, About, Experience, Skills, Projects, Links & resume, Contact, Sections & SEO
- Right side par **Live preview** hai: har change foran dikhta hai (Desktop / Tablet / Mobile)
- **Publish** dabayein: changes GitHub par commit hote hain aur Vercel 1–2 minute mein live website update kar deta hai. Top bar mein "Deploying…" aur phir "✓ Live" dikhega.

Images (project screenshots, skill icons, photo) upload karte waqt browser khud unhein chhota karke `.webp` bana deta hai. Resume PDF bhi upload ho sakti hai (3 MB tak).

Aap ke unsaved changes browser mein mehfooz rehte hain. Page band ho jaye to dobara login par "Restore" ka option milega. "Sections & SEO" mein poore data ka backup download bhi kar sakte hain.

### Templates

25 templates hain (`src/templates/registry.js`): Cosmic 3D (purana design), Aurora Glass, Clean Minimal, Midnight Pro, Neon Cyber, Swiss Grid, Soft Clay, Mono Paper, Ocean Gradient, Bento Dark / Light / Pastel, Split Slate / Paper / Sunset, Terminal Green, Retro Amber, Code Editor, Code Editor Night, Editorial, Noir Luxe, Neo Brutal, Brutal Pop, Classic Resume, Modern CV.

Har template ke colors, fonts aur corners "Colors & fonts" se change ho sakte hain. Har template apni settings yaad rakhta hai.

Kisi template ko bina change kiye dekhna ho to website ke address ke sath `?template=` lagayein, maslan `/?template=bento-dark`.

### Security

- **Khufia URL**: admin ka address server par check hota hai aur website ke code mein nahi hota. Panel se badla hua address aur password `api/_lib/admin-auth.json` mein sirf keyed hash ki shakal mein save hote hain (key Vercel ke `ADMIN_PASSWORD` se banti hai), is liye public GitHub repo se bhi koi inhein nahi nikal sakta. Mushkil address (maslan `/my-panel-7k2x`) zyada mehfooz hai.
- **2FA**: password ke sath Authenticator app (Google Authenticator, Microsoft Authenticator, Authy) ka 6 digit code.
- **Lockout**: 5 ghalat koshishon ke baad us IP ke liye 15 minute tak login band.
- **Safe session**: login httpOnly cookie mein rehta hai (JavaScript nahi parh sakti), 4 ghante baad khud khatam. "Log out" se foran khatam.
- **Password badlein**: admin mein **Sections & SEO → Change password** mein purana password, naya password aur dobara naya password likhein. Live site par naya password 1–2 minute (Vercel deploy) baad chalta hai.
- **Password bhool gaye?** Vercel mein `ADMIN_PASSWORD` ki value badal kar Redeploy karein. Panel se rakha gaya password aur address khud reset ho jate hain, phir `/admin-adnan` par naye `ADMIN_PASSWORD` se login karein.
- **Kamzor password nahi chalega**: `ADMIN_PASSWORD` kam az kam 12 characters ka hona zaroori hai.
- Security headers (clickjacking, HSTS waghaira) `vercel.json` mein hain aur admin page search engines mein nahi aata.

### Admin panel ki pehli dafa setup (sirf ek baar)

**0. Password aur 2FA secret banayein**

Apne computer par ye chalayein:

```powershell
npm run admin:secrets
```

Ye `ADMIN_PASSWORD` aur `ADMIN_TOTP_SECRET` print karega. `ADMIN_TOTP_SECRET` ko Authenticator app mein "Enter a setup key" se add karein (ya dikhaya gaya `otpauth://` link use karein). Ye values kisi ko na dikhayein aur chat mein paste na karein; sirf Vercel mein rakhein.


**1. GitHub token banayein**

1. GitHub par jayein: Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token
2. Name: `portfolio-admin`, Expiration apni marzi se (maslan 1 saal)
3. Repository access: **Only select repositories** → `adnan-portfolio`
4. Permissions → Repository permissions:
   - **Contents**: Read and write
   - **Commit statuses**: Read-only (deploy status dikhane ke liye)
5. Generate karein aur token copy karein. Ye token kisi ko na dikhayein aur chat mein paste na karein.

**2. Vercel mein Environment Variables add karein**

Vercel → apna project → Settings → Environment Variables. Ye add karein (Production ke liye):

| Name | Value |
| --- | --- |
| `ADMIN_PATH` | Optional. Rakhein to admin address yehi fix ho jata hai aur panel se nahi badalta. Na rakhein to `/admin-adnan` ya panel se rakha gaya address |
| `ADMIN_PASSWORD` | Pehla admin password (12+ characters). Baad mein panel se badal sakte hain |
| `ADMIN_TOTP_SECRET` | 2FA secret (Authenticator app wala). Khaali chhorein to 2FA band rahega, magar rakhna behtar hai |
| `GITHUB_TOKEN` | Upar wala GitHub token |
| `GITHUB_REPO` | `adnanmughal1234/adnan-portfolio` (optional, yehi default hai) |
| `GITHUB_BRANCH` | `main` (optional; wohi branch jahan se Vercel deploy karta hai) |

Save karne ke baad Deployments mein jaa kar latest deployment ko **Redeploy** karein, taake nayi settings lag jayein.

**3. Check karein**

`/admin-adnan` (ya apna address) kholein, login karein, koi chhota change karein aur Publish dabayein. GitHub par naya commit aayega aur Vercel khud deploy karega.

### Local computer par admin panel

`.env.local` mein `ADMIN_PASSWORD=...` (aur chahein to `ADMIN_TOTP_SECRET=...`) likhein aur `npm start` chalayein, phir `http://localhost:3000/admin-adnan` kholein.

- Agar `.env.local` mein `GITHUB_TOKEN` **nahi** hai to Publish files seedha computer par save karta hai (`src/data/portfolio.json` aur `public/uploads/`). Phir khud commit aur push karein.
- Agar `GITHUB_TOKEN` hai to local se bhi seedha GitHub par commit hota hai.

## Content kahan hai (code ke liye)

| Jagah | Kya hai |
| --- | --- |
| `src/data/portfolio.json` | Saara content aur chuna hua template (admin panel yehi file update karta hai) |
| `public/images/`, `public/uploads/` | Images aur uploads |
| `src/templates/` | Templates, layouts, theme (colors/fonts) |
| `src/admin/` | Admin panel |
| `api/` | Admin ke server functions (gate, login, save, status) jo Vercel par chalte hain |
| `src/config/contact.js` | Contact form ke fields aur validation |
| `src/config/animation.js` | Animation, galaxy aur 3D earth ki settings |

Text mein `{years}` likhne se woh khud "Years of experience" ki value se badal jata hai.

## Project structure

```text
api/             admin API (Vercel serverless): gate, login, logout, session, data, save, status
src/
  data/          portfolio.json + PortfolioContext
  templates/     registry (25 templates), theme, layouts/, shared/
  admin/         admin panel (panels, fields, upload helper)
  components/    Cosmic 3D template ke components
  hooks/         useInView, useActiveSection, useScrolled, useContactForm
  config/        contact form + animation settings
public/
  images/        project aur skill images
  uploads/       admin se upload hui files
```

## EmailJS settings

Contact form ke liye project ke root mein `.env.local` naam ki file banayein aur EmailJS ki apni values enter karein:

```env
REACT_APP_EMAILJS_PUBLIC_KEY=apki_public_key
REACT_APP_EMAILJS_SERVICE_ID=apki_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=apki_template_id
REACT_APP_EMAILJS_AUTO_REPLY_ID=apki_auto_reply_template_id
```

Environment variables ke baghair bhi website open ho jayegi. Lekin Contact form email bhejne ke liye EmailJS ki upar di hui chaaron settings zaroori hain.

> `.env.local` already `.gitignore` mein shamil hai, is liye ye private credentials Git par upload nahi hoti.

## Project run karein

Development server start karne ke liye:

```powershell
npm start
```

Server chalne ke baad browser mein project khulega. Agar khud khulne mein deri ho, to ye address kholen:

```text
http://localhost:3000
```

Development server ko band karne ke liye terminal mein `Ctrl + C` dabayein.

## Production build banayein

Deploy karne ke liye optimized build banane ke liye:

```powershell
npm run build
```

Build files `build/` folder mein tayyar hoti hain.

## Tests run karein

Test runner interactive mode mein chalane ke liye:

```powershell
npm test
```

## Naya clone ya code update ke baad

Pehli baar:

```powershell
npm install
npm start
```

Dependencies ya `package-lock.json` update hone ke baad clean install ke liye:

```powershell
npm ci
npm start
```

## Port already use hone ki surat mein

Agar port `3000` pehle se use ho raha ho, to React aap se doosra port use karne ke liye pooch sakta hai. Windows par aap manual port bhi set kar sakte hain:

```powershell
$env:PORT=3001
npm start
```

Phir browser mein `http://localhost:3001` kholen.

## Aam maslon ka hal

### `npm` recognized nahi ho raha

- Node.js install ya reinstall karein.
- Installation ke baad PowerShell band kar ke dobara kholen.
- `node --version` aur `npm --version` check karein.

### Dependencies install nahi ho rahi

Project folder mein cache aur purani dependencies clear karke dobara install karein:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
```

> `package-lock.json` delete karne se pehle zarurat ho to backup le lein. Normal `npm ci` use karne ke liye lock file dobara generate ki ja sakti hai.

### Contact form kaam nahi kar raha

Pehle check karein ke `.env.local` project ke root folder mein hai. Saari chaar EmailJS values sahi hain aur value ke aas-paas quotation marks nahi hain.

Changes ke baad development server restart karein:

```powershell
npm start
```
