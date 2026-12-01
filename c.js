const pw=require('/inner_container/opt/toolchains/.nvm/versions/node/v22.23.4/lib/node_modules/@playwright/mcp/node_modules/playwright');
(async()=>{const b=await pw.chromium.launch({executablePath:'/inner_container/opt/playwright/chromium_headless_shell-1232/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:1440,height:800},deviceScaleFactor:2})).newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///projects/sandbox/-test-trdix1/index.html');await p.evaluate(()=>{localStorage.clear();localStorage.setItem('tdx-lang','en');localStorage.setItem('tdx-theme','dark')});await p.reload();await p.waitForTimeout(500);
await p.click('#langBtn');await p.waitForTimeout(300);
await p.screenshot({path:'/projects/sandbox/lang.png',clip:{x:1120,y:50,width:320,height:560},scale:'device'});
await b.close();})();
