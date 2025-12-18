const express = require('express');
const cors = require('cors');

require('dotenv').config();
const router = require('./router/index');
const cookieParser = require("cookie-parser"); 
const connectDB = require('./config/connectDB');
const {app,server} = require('./socket/index')

const allowedOrigins = [
  process.env.FRONTEND_URI
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

app.use(express.json());
app.use(cookieParser()); 

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
    res.json({
        message: "server running at " + PORT
    });
});

app.use('/api', router);

connectDB().then(() => {
    server.listen(PORT, () => {
        console.log("server is running at port " + PORT);
    });
});

