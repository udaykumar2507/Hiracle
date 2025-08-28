const Company = require('../models/Company')
const Hiring = require('../models/Hiring')
const Candidate = require('../models/Candidate')
const Record = require('../models/Record')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { companySignupMail,companyProfileUpdatedMail,candidateHiringDeletedMail,companyProfileDeletedMail} = require('../mailer/controller')

// POST / login
async function login(req, res) {
    try {
        const data = req.body
        if (!data.companyCRN || !data.password || !data.name) {
            return res.status(400).json({ message: "All credentials are required" });
        }
        const company = await Company.findOne({ companyCRN: data.companyCRN, name: data.name })
        if (!company) {
            return res.status(404).json({ message: "Company not found" })
        }
        const isMatch = await bcrypt.compare(data.password, company.password)
        if (!isMatch) {
            return res.status(401).json({ message: "Incorrect password. Please try again" })
        }
        const token = jwt.sign({ id: company._id, role: "company" }, process.env.JWT_SECRET_KEY, { expiresIn: "15m" })
        return res.status(200).json({ message: "Company login successfull", token: token, userData: company })
    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message })
    }
}

// POST /singup
async function signup(req, res) {
    try {
        const data = req.body
        const existingCompany = await Company.findOne({
            $or: [
                { name: data.name },
                { companyCRN: data.companyCRN },
                { phone: data.phone },
                { email: data.email },
                { companySite: data.companySite },
                { linkedIn: data.linkedIn }
            ]
        })
        if (existingCompany) {
            const conflicts = [];
            if (existingCompany.name === data.name) conflicts.push("Name");
            if (existingCompany.companyCRN === data.companyCRN) conflicts.push("Company CRN");
            if (existingCompany.phone === data.phone) conflicts.push("Phone");
            if (existingCompany.email === data.email) conflicts.push("Email");
            if (existingCompany.companySite === data.companySite) conflicts.push("Company Site");
            if (existingCompany.linkedIn === data.linkedIn) conflicts.push("LinkedIn URL");
            conflicts.push("Detail")
            return res.status(400).json({
                message: `Company already registered with given ${conflicts.join(", ")}`
            });
        }

        const hashedPassword = await bcrypt.hash(data.password, 10)

        data.password = hashedPassword

        const newCompany = await Company.create(data)

        const mailer = companySignupMail(newCompany);
                //signup succefull notification to the company by email

        const token = jwt.sign({ id: newCompany._id, role: "company" }, process.env.JWT_SECRET_KEY, { expiresIn: "1h" })

        return res.status(201).json({ message: "Signup successfull", data: newCompany, token: token })

    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

// PATCH /company/profile
async function updateCompany(req, res) {
    try {
        const id = req.token.id
        const updateData = req.body

        const oldCompany = await Company.findById(id);
        if (!oldCompany) {
            return res.status(404).json({ message: "Company not found" });
        }

        if (!updateData || Object.keys(updateData).length === 0) {
            return res.status(400).json({ message: "No update data provided" });
        }

        const company = await Company.findByIdAndUpdate(id, { $set: updateData }, { new: true, runValidators: true });
        companyProfileUpdatedMail(company);

        return res.status(200).json({ message: "Data updated successfully", data: company });
    } catch (error) {
        return res.status(500).json({ message: "Internal Server error", error: error.message })
    }
}

// DELETE /company/profile
async function deleteCompany(req, res) {
    try {
        const companyId = req.token.id;

        // 1. Find company
        const company = await Company.findById(companyId);
        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }

        // 2. Find all hirings of this company
        const hirings = await Hiring.find({ companyId: company._id });

        // Collect all candidate IDs from those hirings
        let candidateIds = [];
        hirings.forEach(h => {
            candidateIds = candidateIds.concat(h.candidates);
        });

        // 3. Delete all records related to these hirings
        // const hiringIds = hirings.map(h => h._id);
        // await Record.deleteMany({ hiringId: { $in: hiringIds } });

        // 4. Delete all hirings
        await Hiring.deleteMany({ companyId: company._id });

        // 5. Delete company
        await Company.findByIdAndDelete(company._id);

        // 6. Send email to company
        await companyProfileDeletedMail(company);

        // 7. Send email to candidates
        const candidates = await Candidate.find({ _id: { $in: candidateIds } });
        for (const candidate of candidates) {
            await candidateHiringDeletedMail(candidate, company.name, new Date().toLocaleDateString());
        }

        return res.status(200).json({ message: "Company and related data deleted successfully" });

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
}
// GEt /company/profile
async function fetchDetail(req, res) {
    try {
        const id = req.token.id
        const companyDetails = await Company.findById(id).select("-password")
        if (!companyDetails) {
            return res.status(404).json({ message: "Company not found" })
        }
        return res.status(200).json({ message: "Company Details fetched successfully", companyDetails: companyDetails })
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}


module.exports = { login, signup, updateCompany, deleteCompany, fetchDetail }