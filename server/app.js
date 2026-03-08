import express from 'express'
import { router } from './routers/user.routes.js';
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get('/',(req,res)=>{
    res.send("hello")
})


app.use(router)


export {app};