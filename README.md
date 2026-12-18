# 🎭 CSTU Strangers

CSTU student der jonno secret code diye anonymous 1-to-1 random chat.

## VS Code e local run
1. [Node.js LTS](https://nodejs.org) install koro
2. VS Code e folder open koro → Terminal:
   ```
   npm install
   npm start
   ```
3. Browser: http://localhost:3000  (default code: `CSTU2026`)
4. Code poltate: `SECRET_CODE=nijerCode npm start` (Windows PowerShell: `$env:SECRET_CODE="nijerCode"; npm start`)
5. Test: server cholar somoy onno terminal e `npm test`

## GitHub + online link
GitHub Pages e **cholbe na** (eta Node/Socket.io server lage). GitHub e code rakho, Render e free deploy koro:
1. GitHub e notun repo baniye push koro
2. https://render.com → New → Web Service → GitHub repo select
3. Build: `npm install`, Start: `npm start`
4. Environment e `SECRET_CODE` = tomar gopon code dao
5. Deploy hole `https://cstu-strangers.onrender.com` moto link pabe
