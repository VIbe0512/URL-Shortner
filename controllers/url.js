const shortID = require('shortid');
const URL = require('../models/url');

async function generateNewShortURL(req, res){
    // validate request body
    const body = req.body;
    if(!body.url) return res.status(400).json({ error: 'url is required' });

    const resultId = shortID();

    await URL.create({
        shortId: resultId,
        redirectUrl: body.url,
        visitHistory: [],
    });

    return res.json({ id: resultId });
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });
    return res.json({ 
        totalClicks:result.visitHistory.length, 
        analytics:result.visitHistory 
    });
}


module.exports = {
    generateNewShortURL,
    handleGetAnalytics
};