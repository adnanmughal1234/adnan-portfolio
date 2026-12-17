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
