const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req,res)=> res.json({ok:true, app:'SWIFT-GIG Backend LIVE', time:new Date()}));
app.post('/api/pay/mtn', (req,res)=>{
  const {phone, amount} = req.body;
  console.log('MTN PAY REQUEST', phone, amount);
  res.json({ok:true, message:'MTN prompt sent (SANDBOX - connect real keys in Render)', ref:'SWIFT-'+Date.now(), phone, amount});
});
app.post('/api/payout/mtn', (req,res)=>{
  const {phone, amount} = req.body;
  res.json({ok:true, message:'Payout queued', ref:'PAYOUT-'+Date.now(), phone, amount});
});
app.get('/api/health', (req,res)=> res.json({ok:true}));
const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Running on '+PORT));
