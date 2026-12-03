// Public API URL only; never put station keys or service-role credentials here.
window.PW_API_BASE = "https://riebuqgapmqfdmzmnrfg.supabase.co/functions/v1/pwlink";
window.pwStatus = function(t){
 let el=document.getElementById("pw-cloud-status");
 if(!el){el=document.createElement("div");el.id="pw-cloud-status";el.setAttribute("role","status");el.style.cssText="position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#15232f;color:#fff;padding:6px 12px;font:12px system-ui;text-align:center;pointer-events:none";document.body.appendChild(el);}
 el.textContent=!window.PW_API_BASE?"PINGwinek: nie skonfigurowano adresu API":t?"PINGwinek · stan stacji: "+new Date(t).toLocaleString("pl-PL")+" · dane rzeczywiste":"PINGwinek · brak aktualnych danych / połączenia. Wcześniejsze dane mogą być nieaktualne.";
};
/* Read only the public weather snapshot. No station HMAC or service-role key. */
window.PW_LIVE_REFRESH_MS = 1000;
window.pwLiveReader = function(){
 let last=0, cached=null;
 return async function(){
   const controller=new AbortController();
   const timeout=setTimeout(()=>controller.abort(),4500);
   try {
     const q=new URLSearchParams({select:"t,data",station:"eq.pingwinek",limit:"1",t:"gt."+last});
     const res=await fetch("https://riebuqgapmqfdmzmnrfg.supabase.co/rest/v1/pw_snapshots?"+q,{
       headers:{apikey:"sb_publishable_2ky3lG7iQuxnU5rbUYORTw_m86WZ11w"},cache:"no-store",signal:controller.signal
     });
     if(!res.ok)throw Error("Public weather API "+res.status);
     const rows=await res.json();
     if(!Array.isArray(rows))throw Error("Invalid weather response");
     if(rows.length){
       const row=rows[0];
       if(!Number.isSafeInteger(row.t)||row.t<=last||row.data?.publiczne!==true||!Number.isSafeInteger(row.data.czas))throw Error("Invalid weather snapshot");
       last=row.t;cached=row.data;
     }
     if(!cached||Date.now()-cached.czas>90000||cached.czas>Date.now()+300000)throw Error("No recent station snapshot");
     return cached;
   } finally {clearTimeout(timeout);}
 };
};
