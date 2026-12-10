{
const CONTACT_EMAIL = "boutarfaothmane@gmail.com";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const col = s => s < 50 ? "var(--c-low,#A3401F)" : s < 70 ? "var(--c-mid,#B7791F)" : "var(--c-ok,#0F6E61)";
const domains = [["Politique de sécurité",72],["Organisation de la sécurité",65],["Gestion des actifs",48],["Sécurité des ressources humaines",70],["Sécurité physique et environnementale",81],["Exploitation et communications",55],["Contrôle d'accès",44],["Acquisition, développement, maintenance",39],["Gestion des incidents",52],["Continuité d'activité",41],["Conformité",63]];
const bar = (name, s, w, extra="") => `<div class="brow" style="grid-template-columns:${w}px 1fr 40px;${extra}"><span>${esc(name)}</span><span class="track"><i style="width:${s}%;background:${col(s)}"></i></span><b style="text-align:right">${s} %</b></div>`;

/* hero mini chart */
const hb=document.getElementById("heroBars"); if (hb) hb.insertAdjacentHTML("beforeend",
  [["Politique de sécurité",72],["Sécurité physique",81],["Exploitation",55],["Contrôle d'accès",44],["Gestion des incidents",52],["Continuité d'activité",41]].map(([n,s]) => bar(n,s,150,"font-size:12px;margin-top:10px")).join(""));

/* features and frameworks */
const icons = {check:"M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9",grid:"M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z",list:"M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",file:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6",down:"M12 3v12M7 10l5 5 5-5M5 21h14",shield:"M12 2l9 4v6c0 5.5-3.8 9.7-9 10-5.2-.3-9-4.5-9-10V6z"};
const ico = (k, c="#0F6E61", s=22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const featEl=document.getElementById("features"); if (featEl) featEl.innerHTML = [
  ["check","Évaluation guidée","Des questionnaires ISO 27001, DNSSI et loi 05-20 en français clair, que vos équipes remplissent et que votre consultant valide."],
  ["grid","Score de préparation","Votre niveau de préparation à la certification ISO 27001 et votre maturité DNSSI, par domaine, pour savoir où concentrer vos efforts."],
  ["list","Plan d'actions vivant","Chaque écart devient une action avec un responsable, une échéance et un statut suivis dans le temps."],
  ["file","Prêt pour la certification ISO 27001","Périmètre, analyse de risques, déclaration d'applicabilité, politiques, audit interne et revue de direction, organisés comme l'attend l'auditeur."],
  ["down","Preuves et rapports en un clic","Preuves rattachées à chaque exigence, et rapports d'écarts, plan d'actions et déclaration d'applicabilité générés en Word et en PDF."],
  ["shield","Analyse de risques EBIOS RM","Les cinq ateliers de la méthode de l'ANSSI, reliés à votre évaluation et à votre plan d'actions."]
].map(([i,t,p]) => `<div class="feat" style="display:flex;flex-direction:column;gap:10px"><span style="width:44px;height:44px;border-radius:12px;background:var(--green-l);display:flex;align-items:center;justify-content:center">${ico(i)}</span><h3 style="font-size:19px">${t}</h3><p>${p}</p></div>`).join("");
const fwEl=document.getElementById("fw"); if (fwEl) fwEl.innerHTML = [["ISO/IEC 27001:2022","Préparation à la certification"],["DNSSI","Inclus"],["Loi 05-20","Inclus"],["EBIOS Risk Manager","Inclus en 2027"],["Bank Al-Maghrib","Pack bancaire, bientôt"],["Loi 09-08 (CNDP)","Bientôt"]]
  .map(([n,s]) => `<div class="box" style="padding:16px"><b style="font-size:15.5px">${n}</b><span style="display:block;font-size:13px;color:var(--muted)">${s}</span></div>`).join("");

/* product tour: lightweight copies of the app screens */
const nav = [["grid","Tableau de bord"],["check","Évaluation DNSSI"],["list","Plan d'actions"],["shield","EBIOS RM"],["file","Rapports"]];
const shell = (active, body) => `<div class="app"><aside class="sb">
  <div style="display:flex;align-items:center;gap:10px;padding:0 8px"><svg width="30" height="30" viewBox="0 0 36 36"><rect width="36" height="36" rx="9" fill="#0F6E61"/><path d="M18 8l8 3.5v6.2c0 5-3.4 8.6-8 10.3-4.6-1.7-8-5.3-8-10.3v-6.2z" fill="none" stroke="#fff" stroke-width="2"/></svg><b style="font-family:'Space Grotesk',sans-serif;font-size:20px">AmanSec</b></div>
  <div class="client"><small>Client</small><b>Atlas Finance (démo)</b><span style="font-size:12px;color:#9AA8BA">Hébergé sur les serveurs du client</span></div>
  <div style="display:flex;flex-direction:column;gap:4px">${nav.map(([i,l],k) => `<div class="item${k===active?" on":""}">${ico(i,"currentColor",18)}${l}</div>`).join("")}</div>
  <div style="margin-top:auto;padding:12px 8px;border-top:1px solid #2A3A50"><b style="display:block;font-size:13.5px">Karim Bennani</b><span style="font-size:12px;color:#9AA8BA">RSSI · Atlas Finance</span></div>
</aside><div class="am">${body}</div></div>`;
const kpi = (l,v,n,c="") => `<div class="box kpi"><span>${l}</span><b${c?` style="color:${c}"`:""}>${v}</b><span>${n}</span></div>`;

const screens = {
  dash: () => shell(0, `<div><span class="tag" style="background:#FFF4E0;color:#7A4B00">Données de démonstration</span><h3 style="margin-top:8px">Tableau de bord</h3><p class="sub">Évaluation DNSSI et loi 05-20 · campagne 2027</p></div>
    <div class="kpis">${kpi("Maturité DNSSI globale","57 %","+9 points depuis janvier")}${kpi("Exigences évaluées","142 / 186","23 en attente de revue")}${kpi("Actions ouvertes","37","9 en retard","var(--c-low,#A3401F)")}${kpi("Preuves jointes","64","5 expirent dans 30 jours")}</div>
    <div class="row2"><div class="box" style="flex:3"><b style="font-family:'Space Grotesk',sans-serif;font-size:18px">Maturité par domaine DNSSI</b>${domains.map(([n,s]) => bar(n,s,230)).join("")}</div>
    <div style="flex:2;display:flex;flex-direction:column;gap:16px"><div class="box"><b style="font-family:'Space Grotesk',sans-serif;font-size:18px">Couverture des référentiels</b>${[["DNSSI",57],["Loi 05-20",61],["ISO/IEC 27001",52]].map(([n,s]) => `<div style="margin-top:12px;display:flex;justify-content:space-between;font-size:13.5px"><span>${n}</span><b>${s} %</b></div><span class="track" style="display:block;height:8px;margin-top:6px"><i style="width:${s}%;background:var(--ink-bar,#0E1B2C)"></i></span>`).join("")}</div>
    <div class="box"><b style="font-family:'Space Grotesk',sans-serif;font-size:18px">Actions prioritaires</b>${[["Mettre en place la revue trimestrielle des droits d'accès","Contrôle d'accès · Élevée · 30 avr. 2027"],["Inventorier et classifier les actifs informationnels","Gestion des actifs · Élevée · 15 mai 2027"],["Formaliser le plan de continuité d'activité","Continuité · Élevée · 31 mai 2027"]].map(([t,m]) => `<div style="padding:10px 0;border-top:1px solid #EEF1F4;margin-top:10px"><div style="font-weight:500">${esc(t)}</div><div style="font-size:12.5px;color:var(--muted)">${esc(m)}</div></div>`).join("")}</div></div></div>`),
  eval: () => shell(1, `<div><p class="sub" style="margin:0">Évaluation DNSSI › Contrôle d'accès</p><h3 style="margin-top:6px">Revue périodique des droits d'accès</h3></div>
    <div class="row2"><div class="box" style="flex:1"><b>Domaines</b>${domains.map(([n],k) => `<div style="display:flex;justify-content:space-between;padding:9px 10px;margin-top:2px;border-radius:8px;font-size:13.5px;${k===6?"background:#E7F3F1;font-weight:600;color:#0A5249":""}"><span>${esc(n)}</span></div>`).join("")}</div>
    <div class="box" style="flex:1.4"><b>Contrôle d'accès · 7 exigences</b>${[["CA-01","Politique de contrôle d'accès formalisée","t-ok","Conforme"],["CA-02","Cycle de vie des comptes utilisateurs","t-mid","Partiel"],["CA-03","Revue périodique des droits d'accès","t-ko","Non conforme"],["CA-04","Gestion des comptes à privilèges","t-mid","Partiel"],["CA-05","Authentification forte des accès distants","t-ok","Conforme"],["CA-06","Mots de passe et secrets","t-na","À évaluer"]].map(([c,t,k,l]) => `<div style="padding:12px;margin-top:8px;border:1px solid #EEF1F4;border-radius:10px"><div style="display:flex;justify-content:space-between"><span style="font-size:12px;font-weight:600;color:var(--muted)">${c}</span><span class="tag ${k}">${l}</span></div><div style="margin-top:6px">${esc(t)}</div></div>`).join("")}</div>
    <div class="box" style="flex:2;display:flex;flex-direction:column;gap:16px"><span style="font-size:12px;font-weight:600;color:var(--muted)">CA-03 · Exigence DNSSI</span><div style="font-size:16px;font-weight:500">Les droits d'accès des utilisateurs sont-ils revus à intervalles réguliers, et les droits devenus inutiles sont-ils retirés ?</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="tag t-na">ISO 27001 · A.5.18</span><span class="tag t-na">ISO 27001 · A.8.2</span><span class="tag t-na">Loi 05-20</span></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">${["Conforme","Partiellement conforme","Non conforme","Non applicable"].map((l,k) => `<span style="padding:12px 16px;border-radius:10px;border:${k===2?"2px solid #0E1B2C;background:#0E1B2C;color:#fff;font-weight:600":"1px solid #C9D0DA"}">${l}</span>`).join("")}</div>
      <div style="padding:12px;border:1px solid #C9D0DA;border-radius:10px;color:var(--soft)">Aucune revue formelle à ce jour. Les droits ne sont pas retirés lors des mutations internes.</div>
      <div style="padding:16px;border-radius:12px;background:#F2F7F6;border:1px solid #CFE5E1"><b style="color:#0A5249;font-size:13px">Revue du consultant · validée</b><div style="margin-top:6px">Lancer une revue trimestrielle des droits sur les applications critiques.</div></div></div></div>`),
  actions: () => shell(2, `<div><h3>Plan d'actions</h3><p class="sub">Chaque écart devient une action suivie, avec un responsable et une échéance.</p></div>
    <div class="kpis">${kpi("Ouvertes","37","")}${kpi("En retard","9","","var(--c-low,#A3401F)")}${kpi("Priorité élevée","14","")}${kpi("Terminées ce trimestre","12","","var(--c-ok,#0F6E61)")}</div>
    <div class="box" style="padding:8px 0"><table class="t"><thead><tr><th>Action</th><th>Domaine</th><th>Priorité</th><th>Responsable</th><th>Échéance</th><th>Statut</th></tr></thead><tbody>${[
      ["Mettre en place la revue trimestrielle des droits d'accès","Contrôle d'accès","Élevée","Karim Bennani","30/04/2027","t-blue","En cours"],
      ["Déployer l'authentification forte sur les comptes à privilèges","Contrôle d'accès","Élevée","Équipe infrastructure","28/02/2027","t-ko","En retard"],
      ["Inventorier et classifier les actifs informationnels","Gestion des actifs","Élevée","Salma Idrissi","15/05/2027","t-na","À faire"],
      ["Formaliser le plan de continuité d'activité","Continuité d'activité","Élevée","Youssef Alaoui","31/05/2027","t-na","À faire"],
      ["Mettre à jour la procédure de gestion des incidents","Gestion des incidents","Moyenne","Salma Idrissi","05/03/2027","t-ko","En retard"],
      ["Chiffrer les sauvegardes conservées hors site","Exploitation","Moyenne","Équipe infrastructure","30/06/2027","t-blue","En cours"],
      ["Sensibiliser les nouveaux arrivants à la sécurité","Ressources humaines","Basse","Ressources humaines","31/01/2027","t-ok","Terminée"]
    ].map(r => `<tr><td style="font-weight:500">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${r[2]}</td><td>${esc(r[3])}</td><td>${r[4]}</td><td><span class="tag ${r[5]}">${r[6]}</span></td></tr>`).join("")}</tbody></table></div>`),
  report: () => shell(4, `<div><h3>Rapports</h3><p class="sub">Des livrables prêts pour l'audit, générés à partir des données de l'évaluation.</p></div>
    <div class="row2"><div style="flex:2;display:flex;flex-direction:column;gap:16px"><div class="box"><b>Type de rapport</b>${[["Rapport d'écarts DNSSI et loi 05-20",1],["Rapport EBIOS RM",0],["Déclaration d'applicabilité ISO 27001",0],["Plan d'actions",0]].map(([t,on]) => `<div style="margin-top:8px;padding:12px;border-radius:10px;${on?"border:2px solid #0F6E61;background:#E7F3F1;font-weight:600":"border:1px solid transparent"}">${esc(t)}</div>`).join("")}</div>
      <div class="box" style="display:flex;gap:10px"><span class="btn" style="flex:1">Exporter en Word</span><span class="btn" style="flex:1;background:#fff;color:var(--ink);border:1px solid #C9D0DA">Exporter en PDF</span></div></div>
      <div style="flex:3;background:#E9ECF0;border-radius:14px;padding:28px;display:flex;justify-content:center"><div style="width:520px;background:#fff;border:1px solid #D9DEE5;padding:44px;display:flex;flex-direction:column;gap:22px">
        <div style="display:flex;justify-content:space-between"><b style="font-family:'Space Grotesk',sans-serif">AmanSec</b><span style="padding:3px 8px;border:1px solid #A3401F;color:#8A3218;font-size:11px;font-weight:700">DIFFUSION RESTREINTE</span></div>
        <div><span style="font-size:12px;font-weight:600;color:var(--muted)">ATLAS FINANCE (DÉMO)</span><div style="font-family:'Space Grotesk',sans-serif;font-size:28px;font-weight:600;line-height:1.2;margin-top:6px">Rapport d'évaluation DNSSI et loi 05-20</div><span style="font-size:13px;color:var(--muted)">Campagne 2027 · version 1.0</span></div>
        <div style="height:3px;width:64px;background:#0F6E61"></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${[["57 %","maturité DNSSI"],["31","écarts"],["14","actions prioritaires"]].map(([v,l]) => `<div style="padding:12px;background:var(--bg)"><b style="font-family:'Space Grotesk',sans-serif;font-size:22px">${v}</b><div style="font-size:11.5px;color:var(--muted)">${l}</div></div>`).join("")}</div>
        <div style="font-size:12.5px;color:var(--soft);line-height:1.8">1. Contexte et périmètre<br>2. Résultats par domaine<br>3. Écarts détaillés et preuves<br>4. Plan d'actions</div></div></div></div>`)
};
const tabs = [
  ["dash","Tableau de bord","Votre maturité par domaine, la couverture de l'ISO 27001, de la DNSSI et de la loi 05-20, et les actions prioritaires, sur un seul écran."],
  ["eval","Évaluation DNSSI","Vos équipes répondent exigence par exigence, joignent leurs preuves, et votre consultant valide chaque réponse."],
  ["actions","Plan d'actions","Chaque écart devient une action avec un responsable, une échéance et un statut, filtrable en un clic."],
  ["report","Rapports","Rapport d'écarts, analyse EBIOS RM ou déclaration d'applicabilité, générés en Word et en PDF."]
];
const tabsEl = document.getElementById("tabs"), scaler = document.getElementById("scaler"), viewport = document.getElementById("viewport"), caption = document.getElementById("caption");
function show(id){
  const t = tabs.find(x => x[0] === id);
  scaler.innerHTML = screens[id]();
  caption.textContent = t[2];
  viewport.setAttribute("aria-label", "Écran " + t[1] + " avec des données de démonstration");
  tabsEl.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.id === id ? "true" : "false"));
}
if (tabsEl) {
tabsEl.innerHTML = tabs.map(([id,l]) => `<button class="tab" role="tab" data-id="${id}" aria-selected="false">${l}</button>`).join("");
tabsEl.addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(b.dataset.id); });
function fit(){ const s = viewport.clientWidth / 1440; scaler.style.transform = `scale(${s})`; viewport.style.height = Math.round(Math.min(600, 760 * s)) + "px"; }
new ResizeObserver(fit).observe(viewport);
show("dash"); fit();
}

/* contact */
document.querySelectorAll(".mail").forEach(a => { a.textContent = CONTACT_EMAIL; a.href = "mailto:" + CONTACT_EMAIL; });
const mailLink = document.getElementById("mailLink");
if (mailLink) { mailLink.textContent = CONTACT_EMAIL; mailLink.href = "mailto:" + CONTACT_EMAIL; }
const formEl=document.getElementById("form"); if (formEl) formEl.addEventListener("submit", e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const body = `Nom : ${v("nom")}\nOrganisation : ${v("org")}\nFonction : ${v("fonction")}\nE-mail : ${v("mail")}\nBesoin : ${v("besoin")}\n\n${v("msg")}`;
  try { window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Demande de démo AmanSec · " + v("org"))}&body=${encodeURIComponent(body)}`; } catch (err) {}
  document.getElementById("formNote").textContent = "Si votre messagerie ne s'est pas ouverte, écrivez-nous directement à " + CONTACT_EMAIL + " en indiquant votre organisation et votre besoin.";
});

/* single screenshot (platform page) */
document.querySelectorAll(".viewport[data-screen]").forEach(vp => {
  const sc = vp.querySelector(".scaler"); sc.innerHTML = screens[vp.dataset.screen]();
  const f = () => { const k = vp.clientWidth / 1440; sc.style.transform = `scale(${k})`; vp.style.height = Math.round(Math.min(600, 760 * k)) + "px"; };
  new ResizeObserver(f).observe(vp); f();
});
/* solutions menu */
document.querySelectorAll(".dd").forEach(dd => {
  const b = dd.querySelector(".ddb");
  b.addEventListener("click", e => { e.stopPropagation(); const o = dd.classList.toggle("open"); b.setAttribute("aria-expanded", o); });
  dd.addEventListener("keydown", e => { if (e.key === "Escape") { dd.classList.remove("open"); b.setAttribute("aria-expanded", "false"); b.focus(); } });
});
document.addEventListener("click", () => document.querySelectorAll(".dd.open").forEach(d => { d.classList.remove("open"); d.querySelector(".ddb").setAttribute("aria-expanded", "false"); }));
}
