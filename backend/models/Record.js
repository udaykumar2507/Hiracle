const mongoose = require('mongoose')

const recordSchema = new mongoose.Schema({
    hiringId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hiring', required: true, immutable: true },
    candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'Candidate', required: true, immutable: true },
    lacking_points: { type: [String], default: [] },
    score: { type: Number, required: true },
    suitable_points: { type: [String], default: [] },
    summary: { type: String, required: true, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Record', recordSchema)
