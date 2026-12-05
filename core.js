function parseCSV(s) {
  const result=[]; let row=[],v="",quoted=false;
  s=String(s).replace(/^\uFEFF/,"");
  for(let i=0;i<s.length;i++){const c=s[i];if(quoted){if(c==='"'){if(s[i+1]==='"'){v+='"';i++;}else quoted=false;}else v+=c;}else if(c==='"'&&v===""){quoted=true;}else if(c===","){row.push(v);v="";}else if(c==="\n"||c==="\r"){if(c==="\r"&&s[i+1]==="\n")i++;row.push(v);if(row.some(x=>x!==""))result.push(row);row=[];v="";}else v+=c;}
  if(quoted)throw Error("Unclosed quoted field"); row.push(v);if(row.some(x=>x!==""))result.push(row);return result;
}
function prepare(s){
  const rows=parseCSV(s),keys=rows.shift()||[];
  const required=["evidence_id","subject_id","event_date","recorded_date","observation","value","unit","source_id","verification_state"];
  if(keys.length!==required.length||new Set(keys).size!==keys.length||required.some(k=>!keys.includes(k)))throw Error("Use the documented synthetic fixture headers.");
  const seen=new Set(),data=[];let duplicates=0;
  const validDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
  for(const a of rows){if(a.length!==keys.length)throw Error("Incorrect number of fields");const r=Object.fromEntries(keys.map((k,i)=>[k,a[i]]));
  if(!r.subject_id.startsWith("FICTIONAL-")||r.verification_state!=="synthetic")throw Error("Only clearly labeled fictional observations are supported in this demo.");
  if(!validDate(r.event_date)||!validDate(r.recorded_date)||!r.evidence_id||!r.source_id||!r.observation||!r.unit)throw Error("Invalid date or missing required field");
  if(r.value.trim()!==""&&!Number.isFinite(Number(r.value)))throw Error("Value must be numeric or blank.");
  const key=JSON.stringify(required.map(k=>r[k]));if(seen.has(key)){duplicates++;continue;}seen.add(key);data.push(r);}
  data.sort((a,b)=>a.event_date.localeCompare(b.event_date)||a.recorded_date.localeCompare(b.recorded_date)||a.evidence_id.localeCompare(b.evidence_id));return {data,duplicates};
}
if(typeof module!=="undefined")module.exports={parseCSV,prepare};
