const express = require('express');
const app = express();

// Home route
app.get('/health-checkup', function(req, res) {
    const username = req.query.username;
    const password = req.query.password;
    const kidney_id = req.query.kidney_id;

    if (username=="suprit" && password=="1234" && kidney_id=="kidney_1") {
        res.json({
            msg: "acha hai thera kidney"
        });
    } else {
        res.json({
            msg: "galat credentials ya kidney id"
        });
    }
});



// Server listen
app.listen(4000);