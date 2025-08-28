// function getCompanySignupEmail(companyName, companyCRN, createdDate) {
//     const subject = `Welcome to Hiracle – Registration Successful`;
//     const message = `
//         <h2>Welcome, ${companyName}!</h2>
//         <p>We are excited to inform you that your company has been successfully registered on <strong>Hiracle</strong>.</p>

//         <p><strong>Registration Details:</strong></p>
//         <ul>
//           <li><strong>Company Name:</strong> ${companyName}</li>
//           <li><strong>Company CRN:</strong> ${companyCRN}</li>
//           <li><strong>Registered On:</strong> ${createdDate}</li>
//         </ul>

//         <p>You can now log in to your account and start using our services.</p>

//         <p>If you have any questions, feel free to reach out to our support team.</p>

//         <p>Best Regards,<br>
//         The Hiracle Team</p>
//     `;
//     return { subject, message };
// }

// module.exports = { getCompanySignupEmail }

// Base template for modern email design
function getBaseEmailTemplate(title, content) {
    return `
    <!-- Main Centering Table -->
    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f3f4f6; font-family: Arial, sans-serif;">
        <tr>
            <td align="center">
                <!-- Main Container -->
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 20px auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
                    
                    <!-- Header Section -->
                    <tr>
                        <td style="background-color: #f9fafb; padding: 15px; text-align: center;">
                            <!-- Hiracle Logo (small) -->
                            <img src="https://i.postimg.cc/wT5KxdcD/Hiracle.png" alt="Hiracle Logo" style="max-width: 100px; height: auto; display: block; margin: 0 auto;">
                        </td>
                    </tr>

                    <!-- Illustration as Background Section -->
                    <tr>
                        <td style="background: url('https://i.postimg.cc/90LWLRXt/images.jpg') no-repeat center center; background-size: cover; text-align: center; padding: 80px 20px;">
                            <h1 style="color: #ffffff; font-size: 26px; font-weight: bold; margin: 0; text-shadow: 1px 1px 4px rgba(0,0,0,0.5);">
                                ${title}
                            </h1>
                        </td>
                    </tr>

                    <!-- Content Section -->
                    <tr>
                        <td style="padding: 25px 30px; text-align: left; color: #374151; font-size: 15px; line-height: 1.6;">
                            ${content}
                            <!-- Signature -->
                            <div style="margin-top: 30px;">
                                <p style="margin: 0;">Thanks,</p>
                                <p style="margin: 4px 0 0;">The Hiracle Team ❤️</p>
                            </div>
                            <p style="text-align: center; margin-top: 35px; font-size: 14px;">
                                For any help or queries, check out our 
                                <a href="#" style="color: #583994; font-weight: 600; text-decoration: none;">Help Page</a>
                            </p>
                        </td>
                    </tr>

                    <!-- Footer Section -->
                    <tr>
                        <td style="background-color: #1f2937; color: #9ca3af; font-size: 12px; padding: 20px; text-align: center;">
                            <p style="margin: 0 0 6px;">&copy; 2023 Hiracle. All rights reserved.</p>
                            <p style="margin: 0 0 10px;">This is a system generated email. Please do not reply.</p>
                            <p style="margin: 12px 0 0;">
                                <a href="#" style="color: #9ca3af; text-decoration: none; margin: 0 10px; font-size: 14px;">Facebook</a>
                                <a href="#" style="color: #9ca3af; text-decoration: none; margin: 0 10px; font-size: 14px;">LinkedIn</a>
                                <a href="#" style="color: #9ca3af; text-decoration: none; margin: 0 10px; font-size: 14px;">Twitter</a>
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
    `;
}



function getCompanySignupEmail(companyName, companyCRN, createdDate) {
    const subject = `Welcome to  Hiracle – Registration Successful`;
    
    const content = `
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Hey ${companyName}, 👋</p>
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">We are excited to inform you that your company has been successfully registered on <strong>Hiracle</strong>.</p>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 8px;"><strong>Registration Details:</strong></p>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Company Name:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${companyName}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Company CRN:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${companyCRN}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Registered On:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${createdDate}</td>
            </tr>
        </table>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">You can now log in to your account and start using our services. We're excited to help you find the perfect candidates for your team!</p>
        
        <!-- CTA Button -->
        <div style="text-align: center; margin: 24px 0;">
            <a href="#" style="display: inline-block; background-color: #583994; color: white; padding: 16px 32px; text-decoration: none; border-radius: 6px; font-weight: bold;">Login to your account</a>
        </div>
        
        <p style="line-height: 1.5; color: #374151;">If you have any questions, feel free to reach out to our support team.</p>
    `;
    
    const message = getBaseEmailTemplate('Welcome to  Hircle!', content);
    return { subject, message };
}

function getHiringCreatedEmail(jobTitle, createdDate) {
    const subject = `Hiracle – Job Posting Created Successfully`;
    
    const content = `
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Hello, 👋</p>
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">We are pleased to inform you that your job posting has been successfully created on <strong>Hiracle</strong>.</p>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 8px;"><strong>Job Details:</strong></p>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Job Title:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${jobTitle}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Created On:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${createdDate}</td>
            </tr>
        </table>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Your job posting is now live and visible to potential candidates. Our AI-powered matching system will start connecting you with qualified applicants right away!</p>
        
        <!-- CTA Button -->
        <div style="text-align: center; margin: 24px 0;">
            <a href="#" style="display: inline-block; background-color: #583994; color: white; padding: 16px 32px; text-decoration: none; border-radius: 6px; font-weight: bold;">View Job Posting</a>
        </div>
        
        <p style="line-height: 1.5; color: #374151;">If you have any questions, feel free to reach out to our support team.</p>
    `;
    
    const message = getBaseEmailTemplate('Job Posting Created Successfully!', content);
    return { subject, message };
}

function getHiringDeletedEmail(jobTitle, deletedDate) {
    const subject = `Hiracle – Job Posting Deleted`;
    
    const content = `
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Hello, 👋</p>
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">This is to confirm that your job posting has been deleted from <strong>Hiracle</strong>.</p>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 8px;"><strong>Job Details:</strong></p>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Job Title:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${jobTitle}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Deleted On:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${deletedDate}</td>
            </tr>
        </table>
        
        <p style="line-height: 1.5; color: #374151;">If this was done in error or you have any questions, please contact our support team. You can always create a new job posting from your dashboard.</p>
        
        <!-- CTA Button -->
        <div style="text-align: center; margin: 24px 0;">
            <a href="#" style="display: inline-block; background-color: #583994; color: white; padding: 16px 32px; text-decoration: none; border-radius: 6px; font-weight: bold;">Create New Job</a>
        </div>
    `;
    
    const message = getBaseEmailTemplate('Job Posting Deleted', content);
    return { subject, message };
}

function getCompanyProfileUpdatedEmail(companyName, updatedDate) {
    const subject = `Hiracle – Company Profile Updated`;
    
    const content = `
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Hey ${companyName}, 👋</p>
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">We are confirming that your company profile on <strong>Hiracle</strong> has been successfully updated.</p>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 8px;"><strong>Update Details:</strong></p>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Company:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${companyName}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Updated On:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${updatedDate}</td>
            </tr>
        </table>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Keeping your company profile up-to-date helps candidates find and connect with your organization. A complete profile increases your visibility in our AI matching system.</p>
        
        <!-- CTA Button -->
        <div style="text-align: center; margin: 24px 0;">
            <a href="#" style="display: inline-block; background-color: #583994; color: white; padding: 16px 32px; text-decoration: none; border-radius: 6px; font-weight: bold;">View Profile</a>
        </div>
        
        <p style="line-height: 1.5; color: #374151;">If you did not make these changes or have any questions, please contact our support team immediately.</p>
    `;
    
    const message = getBaseEmailTemplate('Company Profile Updated', content);
    return { subject, message };
}

function getCompanyProfileDeletedEmail(companyName, deletedDate) {
    const subject = `Hiracle – Company Profile Deleted`;
    
    const content = `
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Hey ${companyName}, 👋</p>
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">This is to confirm that your company profile has been deleted from <strong>Hiracle</strong>.</p>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 8px;"><strong>Details:</strong></p>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Company:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${companyName}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Deleted On:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${deletedDate}</td>
            </tr>
        </table>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">All your data and job postings have been removed from our system. We're sorry to see you go and hope you'll consider using our services again in the future.</p>
        
        <!-- CTA Button -->
        <div style="text-align: center; margin: 24px 0;">
            <a href="#" style="display: inline-block; background-color: #583994; color: white; padding: 16px 32px; text-decoration: none; border-radius: 6px; font-weight: bold;">Register Again</a>
        </div>
        
        <p style="line-height: 1.5; color: #374151;">If this was done in error or you have any questions, please contact our support team immediately.</p>
    `;
    
    const message = getBaseEmailTemplate('Company Profile Deleted', content);
    return { subject, message };
}

function getCandidateHiringDeletedEmail(candidateName, companyName, deletedDate) {
    const subject = `Hiracle – Hiring Event Deleted`;
    const content = `
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Hey ${candidateName}, 👋</p >
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">We regret to inform you that the hiring event organized by <strong>${companyName}</strong> has been deleted from <strong>Hiracle</strong>.</p>
        <p style="line-height: 1.5; color: #374151; margin-bottom: 8px;"><strong>Details:</strong></p>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Company:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid # e5e7eb;">${companyName}</td>
            </tr>           
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Deleted On:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${deletedDate}</td>
            </tr>
        </table>    
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">We apologize for any inconvenience this may cause. If you have any questions or need further assistance, please contact our support team.</p>
    `;  
    const message = getBaseEmailTemplate('Hiring Event Deleted', content);
    return { subject, message };
}

function getHiringEventCompletedEmail(companyName, eventName, completedDate) {
    const subject = `Hiracle – Hiring Event Completed`;
    
    const content = `
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Hey ${companyName}, 👋</p>
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">We are pleased to inform you that your hiring event on <strong>Hiracle</strong> has been successfully completed.</p>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 8px;"><strong>Event Details:</strong></p>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Company:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${companyName}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Event:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${eventName}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Completed On:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${completedDate}</td>
            </tr>
        </table>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">You can now review the results and candidate information in your dashboard. Our AI has analyzed all candidate interactions and prepared detailed reports for your review.</p>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Here's what you can do next:</p>
        <ul style="color: #374151; margin-bottom: 16px;">
            <li style="margin-bottom: 8px;">Review candidate profiles and assessment results</li>
            <li style="margin-bottom: 8px;">Schedule interviews with promising candidates</li>
            <li style="margin-bottom: 8px;">Export candidate data for your records</li>
        </ul>
        
        <!-- CTA Button -->
        <div style="text-align: center; margin: 24px 0;">
            <a href="#" style="display: inline-block; background-color: #583994; color: white; padding: 16px 32px; text-decoration: none; border-radius: 6px; font-weight: bold;">View Results</a>
        </div>
        
        <p style="line-height: 1.5; color: #374151;">If you have any questions, feel free to reach out to our support team.</p>
    `;
    
    const message = getBaseEmailTemplate('Hiring Event Completed', content);
    return { subject, message };
}

function getCandidateSignupEmail (candidateName, signupDate) {
    const subject = `Welcome to Hiracle – Candidate Registration Successful`;
    
    const content = `
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Hey ${candidateName}, 👋</p>
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">We are excited to inform you that your candidate profile has been successfully created on <strong>Hiracle</strong>.</p>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 8px;"><strong>Registration Details:</strong></p>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Candidate Name:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${candidateName}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Registered On:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${signupDate}</td>
            </tr>
        </table>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">You can now log in to your account and start exploring job opportunities tailored to your skills and preferences.</p>
        
        <!-- CTA Button -->
        <div style="text-align: center; margin: 24px 0;">
            <a href="#" style="display: inline-block; background-color: #583994; color: white; padding: 16px 32px; text-decoration: none; border-radius: 6px; font-weight: bold;">Login to your account</a>
        </div>
        
        <p style="line-height: 1.5; color: #374151;">If you have any questions, feel free to reach out to our support team.</p>
    `;
    const message = getBaseEmailTemplate('Welcome to Hiracle!', content);
    return { subject, message };
}

function getCandidateUpdateEmail(candidateName, updatedDate) {
    const subject = `Hiracle – Candidate Profile Updated`;
    
    const content = `
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Hey ${candidateName}, 👋</p>
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">We are confirming that your candidate profile on <strong>Hiracle</strong> has been successfully updated.</p>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 8px;"><strong>Update Details:</strong></p>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Candidate:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${candidateName}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Updated On:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${updatedDate}</td>
            </tr>
        </table>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Keeping your candidate profile up-to-date helps you get matched with the best job opportunities. A complete profile increases your visibility in our AI matching system.</p>
        
        <!-- CTA Button -->
        <div style="text-align: center; margin: 24px 0;">
            <a href="#" style="display: inline-block; background-color: #583994; color: white; padding: 16px 32px; text-decoration: none; border-radius: 6px; font-weight: bold;">View Profile</a>
        </div>
        
        <p style="line-height: 1.5; color: #374151;">If you did not make these changes or have any questions, please contact our support team immediately.</p>
    `;
    const message = getBaseEmailTemplate('Candidate Profile Updated', content);
    return { subject, message };
}

function getCandidateProfileDeletedEmail(candidateName, deletedDate) {
    const subject = `Hiracle – Candidate Profile Deleted`;      
    const content = `
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">Hey ${candidateName}, 👋</p>
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">This is to confirm that your candidate profile has been deleted from <strong>Hiracle</strong>.</p>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 8px;"><strong>Details:</strong></p>
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Candidate:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${candidateName}</td>
            </tr>
            <tr>
                <td width="150" style="padding: 8px; border-bottom: 1px solid #e5e7eb;"><strong>Deleted On:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${deletedDate}</td>
            </tr>
        </table>
        
        <p style="line-height: 1.5; color: #374151; margin-bottom: 16px;">All your data and applications have been removed from our system. We're sorry to see you go and hope you'll consider using our services again in the future.</p>
        
        <!-- CTA Button -->
        <div style="text-align: center; margin: 24px 0;">
            <a href="#" style="display: inline-block; background-color: #583994; color: white; padding: 16px 32px; text-decoration: none; border-radius: 6px; font-weight: bold;">Register Again</a>
        </div>
        
        <p style="line-height: 1.5; color: #374151;">If this was done in error or you have any questions, please contact our support team immediately.</p>
    `;  
    const message = getBaseEmailTemplate('Candidate Profile Deleted', content);
    return { subject, message };    
}

module.exports = { 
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
}