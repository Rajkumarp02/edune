const express = require('express');
const app = express();
const connectDB = require('./configure/mongodbConnect');
const cookies = require("cookie-parser")
// Import the router
const authRouter = require('./routers/auth');

const dns = require('dns');
dns.setServers(['8.8.8.8','1.1.1.1']);

app.use(express.json()); //request body parse json data
app.use(cookies());
// Connect to MongoDB
connectDB();

//end-point
app.use("/api/v1",authRouter); //auth router

const PORT = 8000;
app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
})