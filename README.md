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

## Content aur settings kahan change karein

Saara text, links aur data `src/config/` folder mein hai. Component files ko chhune ki zaroorat nahi:

| File | Kya change hota hai |
| --- | --- |
| `src/config/site.js` | Naam, role, experience ke saal (`experienceYears`), hero aur About ka text, page title/description, footer |
| `src/config/navigation.js` | Menu links, social links (LinkedIn, GitHub, Email, Resume) |
| `src/config/skills.js` | Skills ki list aur icons |
| `src/config/projects.js` | Work section ke projects (naam, screenshot, live/GitHub link) |
| `src/config/contact.js` | Contact form ke labels, placeholders, validation messages |
| `src/config/animation.js` | Animation speed, galaxy stars aur 3D earth ki settings |
| `tailwind.config.js` | Theme colors, font aur content width |

Text mein `{years}` likhne se woh khud `experienceYears` ki value se badal jata hai.

Naya project ya skill add karne ke liye image `src/assets/projects/` ya `src/assets/skills/` mein rakhein (`.webp` behtar hai, project screenshot takreeban 800px wide), config file mein import karein aur list mein entry add karein.

## Project structure

```text
src/
  config/        saara editable content
  components/
    layout/      Navbar, MobileMenu, SocialSidebar, Footer
    sections/    Home, About, Skills, Work, Contact
    cards/       SkillCard, ProjectCard
    ui/          Section, SectionHeading, Reveal, ButtonLink, FormField, Icon
    three/       GalaxyBackground, EarthCanvas (lazy load hote hain)
  hooks/         useInView, useActiveSection, useScrolled, useContactForm
  assets/        optimized .webp images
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
