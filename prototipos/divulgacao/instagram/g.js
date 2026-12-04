const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
await p.goto('file://'+__dirname+'/slides.html');await p.waitForTimeout(2500);
for(let i=1;i<=5;i++){await p.locator('#s'+i).screenshot({path:__dirname+'/post-carrossel-'+i+'.png'});}await b.close();})();
