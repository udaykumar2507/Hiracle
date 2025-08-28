const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
    companyCRN: { type: String, required: true, unique: true, immutable: true },
    password: { type: String, required: true, immutable: true },
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true, match: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/, immutable: true },
    description: { type: String, required: true },
    companySize: { type: Number },
    companyLevel: { type: String },
    companyOwner: { type: String },
    address: { type: String, required: true },
    startedAt: { type: Date, required: true, immutable: true },
    linkedIn: { type: String, required: true, match: /^https?:\/\/(www\.)?linkedin\.com\/.*$/i, unique: true },
    companySite: { type: String, required: true, match: /^https?:\/\/[^\s$.?#].[^\s]*$/i },
    totalHirings: { type: Number, default: 0 },
    totalCandidates: { type: Number, default: 0 },
    totalSelectedCandidates: { type: Number, default: 0 },
    enrollmentTimeline: { type: Map, of: Number, default: {} },
    hirings: { type: [mongoose.Schema.Types.ObjectId], ref: 'Hiring', default: [] }
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);