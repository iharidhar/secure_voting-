const express = require('express');
const router = express.Router();
const Voter = require('../models/Voter');

// POST /api/voters/check-eligibility
// Checks if a voter is eligible to vote in a specific election.
router.post('/check-eligibility', async (req, res) => {
    const { voterId, electionId } = req.body;

    if (!voterId || !electionId) {
        return res.status(400).json({ message: 'voterId and electionId are required.' });
    }

    try {
        const voter = await Voter.findOne({ voterId, electionId });

        if (!voter) {
            return res.status(404).json({ eligible: false, message: 'Voter not found in this election.' });
        }

        if (voter.hasVoted) {
            return res.status(403).json({ eligible: false, message: 'This voter has already cast a ballot.' });
        }

        res.status(200).json({ eligible: true, message: 'Voter is eligible to vote.' });
    } catch (error) {
        res.status(500).json({ message: 'Server error while checking eligibility.', error });
    }
});

// POST /api/voters/mark-as-voted
// Marks a voter as having voted.
router.post('/mark-as-voted', async (req, res) => {
    const { voterId, electionId } = req.body;

    if (!voterId || !electionId) {
        return res.status(400).json({ message: 'voterId and electionId are required.' });
    }

    try {
        const result = await Voter.updateOne({ voterId, electionId }, { $set: { hasVoted: true } });

        if (result.nModified === 0) {
            return res.status(404).json({ message: 'Voter not found or already marked as voted.' });
        }

        res.status(200).json({ message: 'Voter successfully marked as voted.' });
    } catch (error) {
        res.status(500).json({ message: 'Server error while marking voter.', error });
    }
});

// GET /api/voters/lists/:electionId
// Gets the lists of voted and remaining voters for an election.
router.get('/lists/:electionId', async (req, res) => {
    const { electionId } = req.params;

    try {
        const allVoters = await Voter.find({ electionId });

        const votedList = allVoters.filter(v => v.hasVoted);
        const remainingList = allVoters.filter(v => !v.hasVoted);

        res.status(200).json({
            voted: votedList,
            remaining: remainingList,
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error while fetching voter lists.', error });
    }
});

module.exports = router;
