// Public API URL only; never put station keys or service-role credentials here.
window.PW_API_BASE = "https://riebuqgapmqfdmzmnrfg.supabase.co/functions/v1/pwlink";
window.pwStatus = function(t){
 let el=document.getElementById("pw-cloud-status");
 if(!el){el=document.createElement("div");el.id="pw-cloud-status";el.setAttribute("role","status");el.style.cssText="position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#15232f;color:#fff;padding:6px 12px;font:12px system-ui;text-align:center;pointer-events:none";document.body.appendChild(el);}
 el.textContent=!window.PW_API_BASE?"PINGwinek: nie skonfigurowano adresu API":t?"PINGwinek · pomiar stanu: "+new Date(t).toLocaleString("pl-PL")+" · dane rzeczywiste":"PINGwinek · brak aktualnych danych / połączenia. Wcześniejsze dane mogą być nieaktualne.";
};