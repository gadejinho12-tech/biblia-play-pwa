const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2560,height:1440}});
await p.goto('file://'+__dirname+'/banner.html');await p.waitForTimeout(2000);await p.screenshot({path:__dirname+'/banner.png'});await b.close();})();
