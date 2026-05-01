import express from 'express'
import route from './Router/userRoute.js'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose';
const app = express();

app.use(cors());
app.use(express.json())
dotenv.config()
console.log("reg")
app.use('/user', route)
// app.use('/',(req,res)=>{
//     res.send('Hello I am serrver')
// })

// const allowedOrigin = 
// app.use(cors({
//   origin: "https://your-frontend.vercel.app"
// }));

// DB connect
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("✅ MongoDB connected successfully"))
.catch(err => console.error("❌ DB error:", err));

const PORT = process.env.PORT || 3000
app.listen(PORT,()=>{
    console.log(`listning port 3000`)
})