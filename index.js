import env from 'dotenv';
import express from 'express'

env.config();
const app = express()
const port = process.env.PORT;

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/user',(req,res)=>{
    res.send("hello do not use");
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})