(()=>{
const API="https://www.googleapis.com/drive/v3/files",ALL="supportsAllDrives=true",FOLDER="application/vnd.google-apps.folder";
let token="",client,onData;
async function get(url){const r=await fetch(url,{headers:{Authorization:"Bearer "+token}});
  if(!r.ok){if(r.status==401){token="";btn.hidden=false}throw{code:r.status==401?"auth_expired":r.status==403||r.status==404?"permission_denied":"http_"+r.status}}return r}
async function list(q){let out=[],page="";do{const u=API+"?"+new URLSearchParams({q:q+" and trashed=false",pageSize:200,fields:"nextPageToken,files(id,name,mimeType,webViewLink)",supportsAllDrives:true,includeItemsFromAllDrives:true,...(page?{pageToken:page}:{})});
  const d=await(await get(u)).json();out.push(...d.files);page=d.nextPageToken}while(page);return out}
const media=async id=>(await get(API+"/"+id+"?alt=media&"+ALL)).arrayBuffer();
const tools={
  async read_file_content({fileId}){
    const wb=XLSX.read(await media(fileId),{type:"array",cellNF:true});
    const csv=n=>XLSX.utils.sheet_to_csv(wb.Sheets[n]);
    const name=wb.SheetNames.find(n=>csv(n).includes("FINAL STATUS REGISTER"))||wb.SheetNames.find(n=>/final/i.test(n));
    return{payload:{fileContent:name?csv(name):""}}},
  async search_files({query}){
    const root=/^'([^']+)' in ancestors/.exec(query);let files=[];
    if(!root)files=await list(query.replace("title =","name ="));
    else{const todo=[root[1]];while(todo.length){const id=todo.pop();
      for(const f of await list("'"+id+"' in parents"))f.mimeType==FOLDER?todo.push(f.id):f.mimeType=="application/pdf"&&files.push(f)}}
    return{payload:{files:files.map(f=>({id:f.id,title:f.name,viewUrl:f.webViewLink}))}}},
  async download_file_content({fileId}){const b=new Uint8Array(await media(fileId));let s="";
    for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return{payload:{content:btoa(s)}}}
};
const mcp={callTool:(s,t,i)=>token?tools[t](i):Promise.reject({code:"auth_required"}),
  watchTool(s,t,i,h){onData=async()=>{if(!token)return;try{h({type:"data",result:await tools[t](i)})}catch(e){h({type:"error",error:e})}};
    setInterval(onData,900000);document.getElementById("msg").textContent="اضغط «دخول بحساب Google» لعرض البيانات."}};
window.claude={use:async()=>mcp};
const btn=document.createElement("button");btn.className="button button--primary";btn.textContent="دخول بحساب Google";
btn.onclick=()=>{
  if(!window.google){alert("لم يكتمل تحميل خدمة Google، حاول بعد لحظات.");return}
  client??=google.accounts.oauth2.initTokenClient({client_id:CLIENT_ID,scope:"https://www.googleapis.com/auth/drive.readonly",
    callback:r=>{if(!r.access_token)return;token=r.access_token;btn.hidden=true;document.getElementById("msg").textContent="جارٍ قراءة اللوج…";onData?.()}});
  client.requestAccessToken()};
document.querySelector("header").append(btn);
document.getElementById("ref").addEventListener("click",e=>{if(!token){e.stopImmediatePropagation();btn.hidden=false;btn.click()}},true);
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
})();
// زر التثبيت والتنبيه على معرف Google
(()=>{
let ask=null;
const b=document.createElement("button");b.className="button button--primary";b.textContent="تثبيت التطبيق";
b.onclick=async()=>{
  if(ask){ask.prompt();await ask.userChoice;ask=null;return}
  alert(/iphone|ipad|ipod/i.test(navigator.userAgent)?"في Safari: اضغط زر المشاركة، ثم «إضافة إلى الشاشة الرئيسية».":"من قائمة المتصفح ⋮ اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».")};
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ask=e});
addEventListener("appinstalled",()=>b.hidden=true);
addEventListener("DOMContentLoaded",()=>{
  if(matchMedia("(display-mode: standalone)").matches||navigator.standalone)return;
  (document.querySelector("#cover .cbtn")||document.querySelector("header")).append(b)});
addEventListener("load",()=>{
  if(!/^\d+-[\w-]+\.apps\.googleusercontent\.com$/.test(CLIENT_ID))
    document.getElementById("msg").textContent="لم يُضبط معرف Google بعد: ضع Client ID في ملف config.js.";
  if(!/^\d+-[\w-]+\.apps\.googleusercontent\.com$/.test(CLIENT_ID))
    document.querySelectorAll("header button").forEach(x=>{if(x.textContent=="دخول بحساب Google")x.onclick=()=>alert("الدخول لن يعمل قبل وضع Client ID في ملف config.js.")})});
})();
