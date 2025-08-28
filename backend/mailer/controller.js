// const { EmailService } = require('./router'); // import sendEmail from your EmailService
// const { getCompanySignupEmail } = require('./view')

// async function companySignupMail(company) {
//     try {
//         const { subject, message } = getCompanySignupEmail(
//             company.name,
//             company.companyCRN,
//             new Date(company.createdAt).toLocaleDateString()
//         );
//         const result = await EmailService.sendEmail(company.email, subject, message);
//         return { success: result.success, error: result.error || null };
//     } catch (error) {
//         console.error('Error in companySignupMail:', error);
//         return { success: false, error: error.message };
//     }
// }

// module.exports = { companySignupMail };


const { EmailService } = require('./router'); // import sendEmail from your EmailService
const {
    getCompanySignupEmail,
    getHiringCreatedEmail,
    getHiringDeletedEmail,
    getCompanyProfileUpdatedEmail,
    getCompanyProfileDeletedEmail,
    getHiringEventCompletedEmail,
    getCandidateSignupEmail,
    getCandidateUpdateEmail,
    getCandidateProfileDeletedEmail,
    getCandidateHiringDeletedEmail
} = require('./view');

async function companySignupMail(company) {
    try {
        // Using company object properties for email template
        const { subject, message } = getCompanySignupEmail(
            company.name,
            company.companyCRN,
            new Date(company.createdAt).toLocaleDateString()
        );
        const result = await EmailService.sendEmail(company.email, subject, message);

        return { success: result.success, error: result.error || null };
    } catch (error) {
        console.error('Error in companySignupMail:', error);
        return { success: false, error: error.message };
    }
}

async function hiringCreatedMail(companyemail, hiring) {
    try {
        // Using company and job object properties for email template
        const { subject, message } = getHiringCreatedEmail(
            hiring.name, // job title from hiring schema
            new Date(hiring.createdAt || new Date()).toLocaleDateString()
        );
        const result = await EmailService.sendEmail(companyemail, subject, message);

        return { success: result.success, error: result.error || null };
    } catch (error) {
        console.error('Error in hiringCreatedMail:', error);
        return { success: false, error: error.message };
    }
}

async function hiringDeletedMail(companyemail, hiring) {
    try {
        // Using company and job object properties for email template
        const { subject, message } = getHiringDeletedEmail(
            hiring.name, // job title from hiring schema
            new Date().toLocaleDateString()
        );
        const result = await EmailService.sendEmail(companyemail, subject, message);

        return { success: result.success, error: result.error || null };
    } catch (error) {
        console.error('Error in hiringDeletedMail:', error);
        return { success: false, error: error.message };
    }
}

async function companyProfileUpdatedMail(company) {
    try {
        // Using company object properties for email template
        const { subject, message } = getCompanyProfileUpdatedEmail(
            company.name,
            new Date().toLocaleDateString()
        );
        const result = await EmailService.sendEmail(company.email, subject, message);

        return { success: result.success, error: result.error || null };
    } catch (error) {
        console.error('Error in companyProfileUpdatedMail:', error);
        return { success: false, error: error.message };
    }
}

async function companyProfileDeletedMail(company) {
    try {
        const { subject, message } = getCompanyProfileDeletedEmail(
            company.name,
            new Date().toLocaleDateString()
        );
        return await EmailService.sendEmail(company.email, subject, message);
    } catch (error) {
        console.error("Error in companyProfileDeletedMail:", error);
    }
}

async function candidateHiringDeletedMail(candidate, companyName, deletedDate) {
    try {
        const { subject, message } = getCandidateHiringDeletedEmail(
            candidate.name,
            companyName,
            deletedDate
        );
        return await EmailService.sendEmail(candidate.email, subject, message);
    } catch (error) {
        console.error("Error in candidateHiringDeletedMail:", error);
    }
}


async function hiringEventCompletedMail(company, event) {
    try {
        // Using company and event object properties for email template
        const { subject, message } = getHiringEventCompletedEmail(
            company.name,
            event.name,
            new Date().toLocaleDateString()
        );
        const result = await EmailService.sendEmail(company.email, subject, message);

        return { success: result.success, error: result.error || null };
    } catch (error) {
        console.error('Error in hiringEventCompletedMail:', error);
        return { success: false, error: error.message };
    }
}


async function candidateSignupMail(candidate) {
    try {
        const { subject, message } = getCandidateSignupEmail(
            candidate.name,
            new Date(candidate.createdAt).toLocaleDateString()
        );
        const result = await EmailService.sendEmail(candidate.email, subject, message);
        return { success: result.success, error: result.error || null };
    } catch (error) {
        console.error('Error in candidateSignupMail:', error);
        return { success: false, error: error.message };
    }
}


async function CandidateProfileUpdateMail(candidate) {
    try {
        const { subject, message } = getCandidateUpdateEmail(
            candidate.name,
            new Date().toLocaleDateString()
        );
        const result = await EmailService.sendEmail(candidate.email, subject, message);
        return { success: result.success, error: result.error || null };
    } catch (error) {
        console.error('Error in CandidateupdateMail:', error);
        return { success: false, error: error.message };
    }
}   

async function CandidateProfileDeletedMail(candidate) {
    try {
        const { subject, message } = getCandidateProfileDeletedEmail(
            candidate.name,
            new Date().toLocaleDateString()
        );
        const result = await EmailService.sendEmail(candidate.email, subject, message);
        return { success: result.success, error: result.error || null };
    } catch (error) {
        console.error('Error in CandidateProfileDeletedMail:', error);
        return { success: false, error: error.message };
    }
}   
module.exports = {
    companySignupMail,
    hiringCreatedMail,
    hiringDeletedMail,
    companyProfileUpdatedMail,
    hiringEventCompletedMail,
    candidateSignupMail,
    CandidateProfileUpdateMail,
    CandidateProfileDeletedMail,
    candidateHiringDeletedMail,
    companyProfileDeletedMail
};