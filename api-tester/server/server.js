const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();   
app.use(cors());        
app.use(express.json());

const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);


app.post("/test-api", async (req, res) => {

  const { url, method, body } = req.body;

  const start = Date.now();

  try {

    const response = await axios({
      url,
      method,
      data: body
    });

    const end = Date.now();

    res.json({
      status: response.status,
      time: end - start,
      data: response.data
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
});

app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});