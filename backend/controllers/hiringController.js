const Hiring = require('../models/Hiring')
const Company = require('../models/Company');
// // const Candidate = require('../models/Candidate');
const {hiringCreatedMail,hiringDeletedMail}=require('../mailer/controller');

// POST /company/hiring
async function createNewHiring(req, res) {
    try {
        console.log("Request body hello");
        const id = req.token.id;
        const hiringData = req.body;

        const company = await Company.findById(id);
        if (!company) {
            return res.status(404).json({ message: "Company not found" });
        }
        
        const existingHiring = await Hiring.findOne({ name: hiringData.name })
        if (existingHiring) {
            return res.status(409).json({ message: "Hiring with same name already exist, Try with different name" })
        }
        

        // ✅ Convert requirements string to array if it's a string
        if (typeof hiringData.requirements === "string") {
            hiringData.requirements = hiringData.requirements
                .split("\n")
                .filter((r) => r.trim() !== "");
        }
        hiringData.companyId = company._id;
        const startDate = new Date(hiringData.startDate || new Date());
        const deadLineDate = new Date(hiringData.deadLineDate);

        // ✅ Build enrollmentStats map
        const enrollmentStats = {};
        let currentDate = new Date(startDate);
        while (currentDate <= deadLineDate) {
            const formattedDate = currentDate.toISOString().split("T")[0]; // YYYY-MM-DD
            enrollmentStats[formattedDate] = 0;
            currentDate.setDate(currentDate.getDate() + 1);
        }

        hiringData.enrollmentStats = enrollmentStats;
        const hiring = await Hiring.create(hiringData)
        try {
            const mailer = await hiringCreatedMail(company.email, hiring);
            console.log("Email result:", mailer);
        } catch (err) {
            console.error("Failed to send hiring email:", err.message);// optionally continue without failing the request
        }
        company.hirings.push(hiringData._id);
        company.totalHirings += 1;
        await company.save();
        return res.status(200).json({ message: "Hiring & Rounds created successfully", hiring: hiring });

    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
}

//DELETE /company/hiring/:hiringId
async function deleteHiring(req, res) {
    try {
        console.log("heello from controller", req.params)
        const id = req.token.id
        console.log("id", id);
        const company = await Company.findById(id)
        const hiring = await Hiring.findById(req.params.hiringId)
        if (!hiring) {
            return res.status(404).json({ message: "Hiring Not Found" })
        }
        if (hiring.companyId.toString() !== id) {
            return res.status(403).json({ message: "You are not authorized to delete this hiring" })
        }
        await Hiring.findByIdAndDelete(req.params.hiringId)
        company.hirings = company.hirings.filter(h => h.toString() !== req.params.hiringId)
        await company.save()
        const mailer = await hiringDeletedMail(company.email, hiring);
        console.log("Mailer result:", mailer);
        return res.status(200).json({ message: "Hiring deleted successfully" })
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

//GET /company/hirings
async function viewCompanyHirings(req, res) {
    try {
        const id = req.token.id
        const company = await Company.findById(id)
        if (!company) {
            return res.status(404).json({ message: "Company Not Found" })
        }
        const hiringDetails = await Hiring.find({ companyId: id })
        return res.status(200).json({ message: "Company hiring details retrieved", hirings: hiringDetails })
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error", error: error.message })
    }
}

async function getHiringDetails(req, res) {
    try {
        const { hiringId } = req.params;
        const hiring = await Hiring.findById(hiringId);
        if (!hiring) {
            return res.status(404).json({ message: 'Hiring not found' });
        }
        console.log(hiring);
        return res.status(200).json({ message: 'Hiring fetched successfully', hiring: hiring });
    } catch (error) {
        return res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
}

// // // GET /candidate/hirings
// // async function viewCandidateHirings(req, res) {
// //     try {
// //         const id = req.token.id
// //         const candidate = await Candidate.findById(id)
// //         if (!candidate) {
// //             return res.status(404).json({ message: "Candidate Not found" })
// //         }
// //         const hiringDetails = await Hiring.find({})
// //         return res.status(200).json({ message: "Hiring Details Retrieved", hirings: hiringDetails })
// //     } catch (error) {
// //         return res.status(200).json({ message: "Internal Server Error", error: error.message })
// //     }
// // }

// // module.exports = { createNewHiring, deleteHiring, viewCompanyHirings, getHiringDetails, viewCandidateHirings }
module.exports = { createNewHiring, viewCompanyHirings, getHiringDetails, deleteHiring }