// SWIFT-GIG BACKEND - REAL DATABASE v2
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
app.use(cors());
app.use(express.json());

// --- SIMPLE REAL DATABASE (saved to file) ---
let DB_FILE = './swift-db.json';
let db = { users: {}, jobs: {}, chats: [], payments: [], ads: [] };
try { if (fs.existsSync(DB_FILE)) db = JSON.parse(fs.readFileSync(DB_FILE)); } catch(e){}
function saveDB(){ try{ fs.writeFileSync(DB_FILE, JSON.stringify(db)); }catch(e){ console.log("save err", e.message) } }

// Health
app.get('/', (req,res)=> res.json({app:"SWIFT-GIG Backend LIVE", users: Object.keys(db.users).length, jobs: Object.keys(db.jobs).length }));

// --- USERS ---
app.get('/api/users', (req,res)=> res.json(db.users));
app.post('/api/users', (req,res)=>{
  let u = req.body;
  if(!u.phone) return res.status(400).json({error:"phone required"});
  db.users[u.phone] = {...(db.users[u.phone]||{}), ...u, updatedAt: Date.now()};
  saveDB(); res.json({ok:true, user: db.users[u.phone]});
});
app.get('/api/users/:phone', (req,res)=> res.json(db.users[req.params.phone]||null));

// --- JOBS (Real Shared Jobs) ---
app.get('/api/jobs', (req,res)=> res.json(db.jobs));
app.post('/api/jobs', (req,res)=>{
  let j = req.body;
  let id = j.id || "J"+Date.now();
  db.jobs[id] = {...j, id, updatedAt: Date.now()};
  saveDB(); res.json({ok:true, id});
});
app.put('/api/jobs/:id', (req,res)=>{
  let id = req.params.id;
  if(!db.jobs[id]) return res.status(404).json({error:"not found"});
  db.jobs[id] = {...db.jobs[id], ...req.body, updatedAt: Date.now()};
  saveDB(); res.json({ok:true, job: db.jobs[id]});
});
app.delete('/api/jobs/:id', (req,res)=>{ delete db.jobs[req.params.id]; saveDB(); res.json({ok:true}); });

// --- CHATS ---
app.get('/api/chats', (req,res)=> res.json(db.chats.slice(-100)));
app.post('/api/chats', (req,res)=>{ db.chats.push({...req.body, at: Date.now()}); saveDB(); res.json({ok:true}); });

// --- PAYMENTS (keep your old MoMo code below this) ---
app.get('/api/payments', (req,res)=> res.json(db.payments));
app.post('/api/payments', (req,res)=>{ db.payments.push({...req.body, createdAt: Date.now()}); saveDB(); res.json({ok:true}); });

// --- YOUR OLD MOMO ENDPOINTS - KEEP THEM HERE ---
// Paste your existing /api/pay/mtn, /api/pay/airtel, /api/pay/flutterwave, /api/pay/status, /api/payout/mtn below this line
// If you don't have them, add this dummy for testing:
app.post('/api/pay/mtn', (req,res)=>{ let ref="MTN-"+Date.now(); res.json({ok:true, ref, status:"pending", message:"PIN sent (TEST MODE - add real MoMo keys later)"}); });
app.get('/api/pay/status/:ref', (req,res)=>{ res.json({status:"pending", ref:req.params.ref}); });
app.post('/api/pay/airtel', (req,res)=>{ res.json({ok:true, ref:"AIRTEL-"+Date.now(), status:"pending"}); });
app.post('/api/pay/flutterwave', (req,res)=>{ res.json({ok:true, ref:"FLW-"+Date.now(), status:"pending"}); });
app.post('/api/payout/mtn', (req,res)=>{ res.json({ok:true, ref:"PAYOUT-"+Date.now()}); });

const PORT = process.env.PORT || 10000;
app.listen(PORT, ()=> console.log("SWIFT-GIG LIVE on "+PORT));
