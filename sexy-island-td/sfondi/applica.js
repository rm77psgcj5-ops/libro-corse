#!/usr/bin/env node
// Inserisce (o toglie) uno degli sfondi ad acquerello nella schermata iniziale de "Il Colpo: America".
//
//   node applica.js <n> <percorso/index.html>     n = 1..6  -> mette lo sfondo n (sostituisce quello eventualmente già presente)
//   node applica.js 0 <percorso/index.html>       toglie lo sfondo e si torna al viola di prima
//
// Cosa fa: legge sfondo<n>.svg (stessa cartella di questo file) e lo incolla come PRIMO figlio di
// <div class="ov" id="ovStart">, tra i commenti <!--SFONDO-COLPO--> ... <!--/SFONDO-COLPO-->.
// Non tocca CSS né JS: l'SVG ha già position:absolute; inset:0; z-index:-1; pointer-events:none
// (z-index:-1 lo tiene sopra il gradiente viola di #ovStart ma sotto titolo, eroe e pulsanti,
// perché #ovStart è già un contesto di impilamento: position:absolute + z-index:10).
// Per toglierlo a mano: cancellare tutto ciò che sta tra i due commenti, commenti compresi.
//
// Da codice:  require('./applica.js').applica(html, n) -> nuovo html ;  .togli(html) -> html senza sfondo
const fs=require('fs'),path=require('path');
const A='<!--SFONDO-COLPO-->',Z='<!--/SFONDO-COLPO-->';
const RE=/<!--SFONDO-COLPO-->[\s\S]*?<!--\/SFONDO-COLPO-->/g;
const ANCORA=/<div\s+class="ov"\s+id="ovStart"\s*>/;
function togli(html){return html.replace(RE,'');}
function applica(html,n){
  n=Number(n);
  if(!Number.isInteger(n)||n<1||n>6)throw new Error('n deve essere un intero da 1 a 6 (0 per togliere)');
  const svg=fs.readFileSync(path.join(__dirname,'sfondo'+n+'.svg'),'utf8').trim();
  html=togli(html);
  const m=html.match(ANCORA);
  if(!m)throw new Error('non trovo <div class="ov" id="ovStart"> nel file');
  const i=m.index+m[0].length;
  return html.slice(0,i)+A+svg+Z+html.slice(i);
}
module.exports={applica,togli};
if(require.main===module){
  const [n,file]=process.argv.slice(2);
  if(n===undefined||!file){console.error('uso: node applica.js <0..6> <index.html>   (0 = togli lo sfondo)');process.exit(1);}
  const html=fs.readFileSync(file,'utf8');
  const out=n==='0'?togli(html):applica(html,n);
  if(out===html){console.log('nessuna modifica');process.exit(0);}
  fs.writeFileSync(file,out);
  console.log(n==='0'?'sfondo tolto da '+file:'sfondo '+n+' inserito in '+file+'  (per toglierlo: node applica.js 0 '+file+')');
}
