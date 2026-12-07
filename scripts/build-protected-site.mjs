import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {randomBytes,pbkdf2Sync,createCipheriv,createDecipheriv} from 'node:crypto';
import assert from 'node:assert/strict';

const password=process.env.SITE_PASSWORD;
if(typeof password!=='string'||password.length<16||password.length>128||!password.trim()){
  throw new Error('Set repository secret SITE_PASSWORD to a strong, unique passphrase of 16–128 characters before deployment.');
}
let html=readFileSync('index.html','utf8');
for(const name of ['question-bank-v3.js','study-explanations.js']){
  const marker='<script src="'+name+'"></script>';
  assert(html.includes(marker),'Expected source script missing: '+name);
  const code=readFileSync(name,'utf8');
  assert(!/<\/script/i.test(code),'Unexpected script-closing sequence');
  html=html.replace(marker,()=>'<script>\n'+code+'\n</script>');
}
const authStart=html.indexOf('/* A device-local UI lock.');
assert(authStart>=0,'Expected legacy auth block missing; inspect index.html before deployment.');
const end=html.indexOf('</script>',authStart);
assert(end>authStart,'Cannot locate legacy auth end.');
html=html.slice(0,authStart)+
  "\ndocument.getElementById('logoutBtn').onclick=()=>{if(session&&!session.done&&!confirm('Thoát bài đang làm và khóa website?'))return;location.reload()};\nhome();\n"+html.slice(end);
assert(html.includes('<button id="homeBtn" hidden>Trang chủ</button>'));
assert(html.includes('<button id="logoutBtn" hidden>Đăng xuất</button>'));
html=html.replace('<button id="homeBtn" hidden>','<button id="homeBtn">')
 .replace('<button id="logoutBtn" hidden>','<button id="logoutBtn">')
 .replace('<button id="changePassBtn" hidden>Đổi mật khẩu</button>','')
 .replace(/DATABASE STUDY LAB · [\d.]+/,'DATABASE STUDY LAB · PRIVATE ACCESS');
assert(!html.includes('const AUTH_KEY='));
assert(!/<script\s+src=/i.test(html),'Unencrypted external JavaScript references are not allowed.');
const plaintext=Buffer.from(html,'utf8');
const rounds=600000,salt=randomBytes(16),iv=randomBytes(12);
const key=pbkdf2Sync(password,salt,rounds,32,'sha256');
const cipher=createCipheriv('aes-256-gcm',key,iv);
const ciphertext=Buffer.concat([cipher.update(plaintext),cipher.final(),cipher.getAuthTag()]);
const verify=createDecipheriv('aes-256-gcm',key,iv);
verify.setAuthTag(ciphertext.subarray(-16));
assert(Buffer.concat([verify.update(ciphertext.subarray(0,-16)),verify.final()]).equals(plaintext),'Encryption round-trip failed.');
const payload=JSON.stringify({rounds,salt:salt.toString('base64'),iv:iv.toString('base64'),data:ciphertext.toString('base64')});
const browserCode=String.raw`
const form=document.getElementById('unlockForm'),input=document.getElementById('sitePassword'),btn=document.getElementById('unlockBtn'),status=document.getElementById('status');
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
document.getElementById('showPassword').onchange=e=>input.type=e.target.checked?'text':'password';
form.addEventListener('submit',async e=>{
  e.preventDefault();if(btn.disabled)return;
  btn.disabled=true;status.textContent='Đang kiểm tra mật khẩu…';
  try{
    if(!window.isSecureContext||!window.crypto?.subtle)throw new Error('unsupported');
    const config=JSON.parse(document.getElementById('payload').textContent);
    const imported=await crypto.subtle.importKey('raw',new TextEncoder().encode(input.value),'PBKDF2',false,['deriveKey']);
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b64(config.salt),iterations:config.rounds},imported,{name:'AES-GCM',length:256},false,['decrypt']);
    const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(config.iv),tagLength:128},key,b64(config.data));
    input.value='';
    const content=new TextDecoder('utf-8',{fatal:true}).decode(clear);
    document.open();document.write(content);document.close();
  }catch(err){
    input.value='';
    status.textContent=err.message==='unsupported'?'Cần HTTPS và trình duyệt hỗ trợ Web Crypto.':'Mật khẩu không đúng hoặc dữ liệu không thể mở. Hãy thử lại.';
    btn.disabled=false;input.focus();
  }
});
`;
const shell='<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CSDL Study Lab — Đăng nhập</title><style>'+
':root{color-scheme:dark;--bg:#10182a;--panel:#1a2740;--line:#41516f;--text:#eef3ff;--muted:#b5c5e4;--accent:#7f96ff}*{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;place-items:center;padding:20px;background:radial-gradient(ellipse at 30% 15%,#263870,var(--bg) 65%);font:15px/1.6 system-ui,sans-serif;color:var(--text)}main{width:min(100%,450px);background:var(--panel);border:1px solid var(--line);border-radius:24px;padding:32px;box-shadow:0 20px 65px #0005}.icon{width:56px;height:56px;border-radius:16px;background:#465bc8;display:grid;place-items:center;margin-bottom:18px}.tag{font-size:11px;letter-spacing:1.6px;color:var(--muted);font-weight:750}h1{font-size:30px;margin:10px 0 6px;line-height:1.2}p{color:var(--muted);margin:0 0 18px}form{display:grid;gap:12px}label{font-weight:650}input[type=password],input[type=text]{width:100%;border-radius:10px;border:1px solid var(--line);background:#10192c;color:var(--text);padding:13px;font:inherit}input:focus-visible,button:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.show{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--muted)}button{border:0;background:#5265d9;color:white;border-radius:10px;padding:13px;font:inherit;font-weight:750;cursor:pointer}button:disabled{opacity:.6;cursor:wait}#status{font-size:13px;color:#ffc6c6;min-height:1.4em;margin:0}.note{border-top:1px solid var(--line);padding-top:13px;margin-top:12px;margin-bottom:0;font-size:12px}</style></head><body><main>'+
'<div class="icon" aria-hidden="true"><svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14.5v2.5"/></svg></div><div class="tag">CSDL STUDY LAB</div><h1>Đăng nhập</h1><p>Nhập mật khẩu do chủ website cung cấp để tiếp tục ôn tập.</p><form id="unlockForm"><label for="sitePassword">Mật khẩu truy cập</label><input id="sitePassword" type="password" autocomplete="current-password" maxlength="128" required><label class="show"><input id="showPassword" type="checkbox"> Hiện mật khẩu</label><button id="unlockBtn" type="submit">Đăng nhập</button><p id="status" role="alert"></p></form><p class="note">Không có chức năng tự đăng ký hoặc tự tạo mật khẩu. Liên hệ chủ website nếu bạn chưa có quyền truy cập.</p><noscript>Cần bật JavaScript để mở khóa nội dung.</noscript></main>'+
'<script id="payload" type="application/json">'+payload+'</script><script>'+browserCode+'</script></body></html>';
assert(!shell.includes('const legacyBank='),'Plain question bank must not appear in published HTML.');
mkdirSync('_protected_site',{recursive:true});
writeFileSync('_protected_site/index.html',shell,'utf8');
console.log('Encrypted website generated and authenticated-decryption round trip passed.');
