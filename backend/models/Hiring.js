const mongoose = require('mongoose')

const hiringSchema = new mongoose.Schema({
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true, immutable: true },
    name: { type: String, required: true, unique: true },
    companyCRN: { type: String, required: true },
    ctc: { type: String, required: true },
    type: { type: String, enum: ["FULL_TIME", "PART_TIME", "INTERN", "CONTRACT", "FREELANCE", "NA"], required: true },
    description: { type: String, required: true },
    startDate: { type: Date, default: new Date() },
    deadLineDate: { type: Date, required: true },
    openings: { type: Number, required: true },
    requirements: { type: [String], required: true },
    status: { type: String, enum: ["COMPLETED", "UPCOMING"], default: "UPCOMING" },
    enrollmentStats: { type: Map, of: Number, default: {} },
    candidates: { type: [mongoose.Schema.Types.ObjectId], ref: 'Candidate', default: [] }
}, { timestamps: true });

module.exports = mongoose.model('Hiring', hiringSchema)