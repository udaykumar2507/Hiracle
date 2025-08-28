
const base = process.env.BASE_API

const API = {
    PDF_ANALYZER: `${base}/analyze-pdf`,
    FETCH_TECHNICAL: `${base}/technical-round`,
    FETCH_APTITUDE: `${base}/aptitude-round`,
    FETCH_PROBLEM: `${base}/problem-round`,
    VALIDATE_PROBLEM: `${base}/validate-problem`,
    ASSIGN_TASK: `${base}/assign-task`,
    CREATE_CHATBOT: `${base}/create-chatbot`,
    QUERY_CHATBOT: `${base}/query-chatbot`,
    REPORT_GENERATOR: `${base}/report-generator`,
    FETCH_LITERATURE: `${base}/communication-round`
};

module.exports = API