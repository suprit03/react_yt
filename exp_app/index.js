const express = require("express");
const { z } = require("zod");

const app = express();

const schema = z.array(z.number());   // ✅ ab sahi hai

app.use(express.json());

app.post('/health-checkup', function (req, res) {
    const kidneys = req.body.kidneys;
    const response = schema.safeParse(kidneys); 
    res.send({ response });
});

// Server listen
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
