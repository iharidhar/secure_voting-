const mongoose = require('mongoose');

const VoterSchema = new mongoose.Schema({
    voterId: {
        type: String,
        required: true,
        unique: true,
        index: true,
    },
    electionId: {
        type: String,
        required: true,
        index: true,
    },
    hasVoted: {
        type: Boolean,
        default: false,
    },
}, { timestamps: true });

module.exports = mongoose.model('Voter', VoterSchema);
