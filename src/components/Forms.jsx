
import { useState } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
const privacy = 'Please do not submit medical information, protected health information or sensitive personal data through this general inquiry form.'
export function InquiryForm({title='Send an inquiry',kind='general',fields=[]}){
 const [status,setStatus]=useState('')
 const [busy,setBusy]=useState(false)
 const defaults={
  appointment:[['name','Full name','text'],['email','Email','email'],['phone','Phone','tel'],['service','Service of interest','select:Select a service|Mobile & on-site phlebotomy|Drug testing collection|DNA & specialty collection|Medical courier|Paramedical services|Clinical laboratory & screening|Telehealth support|Maternal health|Clinical education|Wellness coaching|Corporate partnership|Other'],['contact','Preferred contact method','select:Select method|Email|Phone'],['date','Preferred appointment date','date'],['time','Preferred appointment time','text'],['message','General message','textarea']],
  general:[['name','Name','text'],['company','Company','text'],['email','Email','email'],['phone','Phone','tel'],['category','Inquiry category','select:Choose category|Service inquiry|General business|Leadership|Other'],['message','Message','textarea']],
  partnership:[['organization','Organization name','text'],['name','Contact name','text'],['email','Business email','email'],['phone','Phone','tel'],['type','Partnership type','select:Choose type|Laboratory|Healthcare provider|Corporate|Vendor|Community organization|Other'],['service','Service interest','text'],['details','Additional details','textarea']],
  government:[['organization','Organization','text'],['name','Contact person','text'],['email','Email','email'],['opportunity','Contracting opportunity','text'],['service','Service category','text'],['message','Message','textarea']],
  event:[['organization','Organization','text'],['name','Contact name','text'],['email','Email','email'],['phone','Phone','tel'],['type','Event type','select:Choose event|Health fair|Corporate wellness|Workshop|Community outreach|Other'],['date','Proposed date','date'],['location','Event location','text'],['participants','Estimated participants','number'],['details','Additional information','textarea']],
  education:[['name','Name','text'],['email','Email','email'],['phone','Phone','tel'],['program','Program of interest','text'],['format','Preferred format','select:Choose format|Virtual|In person|Either'],['message','Additional message','textarea']]
 }
 const list=fields.length?fields:defaults[kind]||defaults.general
 function submit(e){e.preventDefault();setBusy(true);setStatus('');const form=e.currentTarget;if(!form.reportValidity()){setBusy(false);return}setTimeout(()=>{setBusy(false);setStatus('success');form.reset()},250)}
 return <form className="inquiry-form" onSubmit={submit}>
  <h3>{title}</h3><div className="form-grid">{list.map(([name,label,type])=><label className={type==='textarea'?'field full':'field'} key={name}>{label}{type.startsWith('select:')?<select name={name} required defaultValue=""><option value="" disabled>{type.split(':')[1].split('|')[0]}</option>{type.split(':')[1].split('|').slice(1).map(x=><option key={x}>{x}</option>)}</select>:type==='textarea'?<textarea name={name} rows="4" required placeholder="How can MHL help?"/>:<input name={name} type={type} required={name!=='phone'&&name!=='company'&&name!=='time'&&name!=='participants'} min={type==='date'?new Date().toISOString().slice(0,10):undefined} placeholder={type==='text'?'Enter '+label.toLowerCase():undefined}/>}</label>)}</div>
  <p className="privacy-note"><AlertCircle size={16}/>{privacy}</p>
  <button className="button" type="submit" disabled={busy}>{busy?'Submitting…':'Submit inquiry'} <span>↗</span></button>
  {status==='success'&&<p className="form-success" role="status"><CheckCircle2 size={18}/> Demo submission complete. No message was sent to MHL. Connect an approved form or backend to receive inquiries.</p>}
 </form>
}
