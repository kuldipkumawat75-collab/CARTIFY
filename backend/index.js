const express= require("express");
const cors = require("cors");
const dotenv= require("dotenv");
const connectDB=require("./config/db.js");


dotenv.config();
connectDB();
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());
app.get("/",(req,res)=>{
    res.send("cartify backend is running ");
});



app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'))
app.use('/api/orders', require('./routes/orderRoutes.js/index.js'))
app.use('/api/payment', require('./routes/paymentRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));


const PORT=process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});