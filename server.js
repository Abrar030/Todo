const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/", require("./routes/todoRoutes"));

app.listen(3000,() =>{
    console.log('Server is running on port 3000');
});