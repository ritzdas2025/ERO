const express = require('express');
const app = express();
const port = process.env.PORT || 4000;
app.get('/api/products', (req,res)=>{
  const products = Array.from({length:20}).map((_,i)=>({
    id:i+1,
    title:`Server product ${i+1}`,
    price: (Math.random()*100+5).toFixed(2),
    image: `https://via.placeholder.com/300x240.png?text=Srv+${i+1}`
  }));
  res.json(products);
});
app.listen(port, ()=>console.log('Server listening on', port));
