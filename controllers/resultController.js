const Result = require("../models/result");

// Save Result
exports.saveResult = async (req, res) => {
    try {
        const result = new Result(req.body);
        const savedResult = await result.save();
        res.status(201).json(savedResult);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get Leaderboard
exports.getResults = async (req, res) => {
    try {
        const results = await Result.find().sort({ score: -1 });
        res.json(results);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};