const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.AICRUTER_EMAIL,
        pass: process.env.AICRUTER_PASSWORD
    }
});

const EmailService = {
    sendEmail: async (to, subject, message) => {
        const mailOptions = {
            from: process.env.AICRUTER_EMAIL,
            to: to,
            subject: subject,
            html: message
        };

        try {
            await transporter.sendMail(mailOptions);
            return { success: true, message: 'Email sent successfully' };
        } catch (error) {
            console.error('Email error:', error);
            return { success: false, error: error.message };
        }
    }
};

module.exports = { EmailService };