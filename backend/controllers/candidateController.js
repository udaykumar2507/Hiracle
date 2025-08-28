const Candidate = require('../models/Candidate');
const Record = require('../models/Record');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {candidateSignupMail,CandidateProfileUpdateMail, CandidateProfileDeletedMail} = require('../mailer/controller');

// POST /signup
async function signup(req, res) {
    try {
        const candidate = req.body;
        const existing = await Candidate.findOne({
            $or: [
                { email: candidate.email },
                { phone: candidate.phone },
                { linkedIn: candidate.linkedin }
            ]
        });

        if (existing) {
            const conflicts = [];
            if (existing.phone == candidate.phone) conflicts.push("Phone");
            if (existing.email === candidate.email) conflicts.push("Email");
            if (existing.linkedIn === candidate.linkedIn) conflicts.push("LinkedIn");
            conflicts.push("Detail")
            return res.status(400).json({
                message: `Candidate already registered with given ${conflicts.join(", ")}`
            });
        }
        const hashedPassword = await bcrypt.hash(candidate.password, 10);
        candidate.password = hashedPassword
        const newCandidate = await Candidate.create(candidate);

        const token = jwt.sign({ id: newCandidate._id, role: 'candidate' }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });
        const mailer = await candidateSignupMail(newCandidate);
        console.log("Email result:", mailer);

        res.status(201).json({ message: "Signup successful", token: token, candidate: newCandidate });
    } catch (error) {
        res.status(500).json({ message: "Internal Serve Error", error: error.message });
    }
};

// // POST /login
async function login(req, res) {
    try {
        const data = req.body;

        const candidate = await Candidate.findOne({ email: data.email });
        if (!candidate) {
            return res.status(400).json({ message: "Candidate not found with given email" });
        }

        const isMatch = await bcrypt.compare(data.password, candidate.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect Password, Try again" });
        }
        const token = jwt.sign({ id: candidate._id, role: 'candidate' }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });

        res.status(200).json({ message: "Login successful", token: token, candidate: candidate });
    } catch (error) {
        res.status(500).json({ message: "Internal Serve Error", error: error.message });
    }
};

// // GET /profile
async function getProfile(req, res) {
    try {
        const id = req.token.id
        const candidate = await Candidate.findById(id).select('-password');
        if (!candidate) {
            return res.status(404).json({ message: "Candidate not found" });
        }
        res.status(200).json(candidate);
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};

// // PATCH /profile
async function updateProfile(req, res) {
    try {
        const id = req.token.id
        const updates = req.body;
        const candidate = await Candidate.findByIdAndUpdate(id, { $set: updates }, { new: true, runValidators: true }).select('-password');
        if (!candidate) {
            return res.status(404).json({ message: "Candidate Not found" })
        }
        res.status(200).json({ message: "Profile updated successfully", candidate: candidate });
        const mailer = await CandidateProfileUpdateMail(candidate);
        console.log("Email result:", mailer);
    } catch (error) {
        res.status(500).json({ message: "Failed to update profile", error: error.message });
    }
};

//DELETE /profile
async function deleteProfile(req, res) {
    try {
        const id = req.token.id
        const deletedCandidate = await Candidate.findByIdAndDelete(id)

        if (!deletedCandidate) {
            return res.status(404).json({ message: "Candidate Not Found" })
        }
        const mailer = await CandidateProfileDeletedMail(deletedCandidate);
        console.log("Email result:", mailer);
        return res.status(200).json({ message: "Candidate Profile Deleted Succesfully", candidate: deletedCandidate })
               
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

async function getMyRecords(req, res) {
    try {
        const candidateId = req.token.id; 
        const records = await Record.find({ candidateId })
            .populate('hiringId', 'title description') 
            .sort({ createdAt: -1 }); 

        if (!records || records.length === 0) {
            return res.status(404).json({ message: "No records found for this candidate" });
        }

        res.status(200).json({ 
            message: "Records fetched successfully", 
            records 
        });
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch records", error: error.message });
    }
}


module.exports = { signup, login, getProfile, updateProfile, deleteProfile, getMyRecords };