#!/usr/bin/env node
import fs from "node:fs";
function usage(){console.error("Usage: validate-daily-brief-recency.mjs --start YYYY-MM-DD --end YYYY-MM-DD --candidates FILE [--allow-out-of-window]");process.exit(2)}
const args=process.argv.slice(2);const valueFor=(flag)=>{const i=args.indexOf(flag);if(i===-1||!args[i+1])usage();return args[i+1]};
const start=valueFor("--start");const end=valueFor("--end");const path=valueFor("--candidates");const allow=args.includes("--allow-out-of-window");const iso=/^\d{4}-\d{2}-\d{2}$/;
if(!iso.test(start)||!iso.test(end)||start>end)usage();
const candidates=JSON.parse(fs.readFileSync(path,"utf8"));if(!Array.isArray(candidates))throw new Error("Candidate file must contain a JSON array.");
const rejected=[];for(const [index,candidate] of candidates.entries()){const date=candidate?.publishedAt;if(!iso.test(date??"")){rejected.push({index,title:candidate?.title??"(untitled)",publishedAt:date??null,reason:"missing or invalid publishedAt"})}else if(date<start||date>end){rejected.push({index,title:candidate?.title??"(untitled)",publishedAt:date,reason:`outside inclusive window ${start}..${end}`})}}
console.log(`Recency gate: publishedAt must be within inclusive window ${start}..${end}.`);console.log(`Candidates: ${candidates.length}; accepted: ${candidates.length-rejected.length}; rejected: ${rejected.length}.`);for(const item of rejected)console.error(`REJECT ${item.publishedAt??"no-date"} — ${item.title}: ${item.reason}`);
if(rejected.length&&!allow)process.exit(1);if(rejected.length)console.log("Explicit parent-task exception enabled with --allow-out-of-window.");
