import {execFileSync} from 'node:child_process';import {readdir,access} from 'node:fs/promises';
for(const file of ['public/index.html','public/style.css','public/config.js','public/assets/sharks-9199.png','supabase/schema.sql'])await access(file);
for(const file of await readdir('public/js'))if(file.endsWith('.js'))execFileSync(process.execPath,['--check','public/js/'+file],{stdio:'inherit'});
console.log('Arquivos estáticos e sintaxe JavaScript verificados.');
