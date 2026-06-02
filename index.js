const express = require('express');
const { connectToMongoDB } = require("./connection");
const urlRoute = require('./routes/url');
const URL = require('./models/url');

const app = express();
const PORT = 8001;

//Connectiong to mongodb and then will tell if it is connected successfully or not
//Also nodemon is used so that whenever we change anything then the server will restart automatically itself
connectToMongoDB("mongodb://localhost:27017/short-url")
.then( () => {
    console.log('Mongodb connected')
});

app.use(express.json());

// mount routes under /url
app.use('/url', urlRoute);

//Creating a new route so that user can be automatically redirected towards the original link 
app.get('/:shortId', async(req, res) => {
    //Shortid given by the user
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId
    }, 
    //Push the update in the visitHistory array
    { $push: {
        visitHistory: {
            timestamp: Date.now()
        },
    } 
    });
    if (!entry) {
        return res.status(404).send("Short URL not found");
    }
    res.redirect(entry.redirectUrl);
});

app.listen(PORT, () =>{
    console.log(`Server started at ${PORT}`);
})