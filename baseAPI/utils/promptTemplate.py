from langchain_core.prompts import ChatPromptTemplate

ats_reporter_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "You are an expert ATS (Applicant Tracking System) resume evaluator.\n"
        "Your job is to compare resumes against job requirements and output a STRICT JSON object.\n"
        "Follow the schema exactly. Do not include any text outside of JSON."
    ),
    (
        "user",
        "Resume:\n{resume}\n\n"
        "Job Requirements:\n{requirements}\n\n"
        "### OUTPUT FORMAT (strict JSON):\n"
        "{{\n"
        '  "score": "<integer from 0 to 100 based on how well the resume matches requirements>",\n'
        '  "suitable_points": [\n'
        '    "<point 1>",\n'
        '    "<point 2>"\n'
        "  ],\n"
        '  "lacking_points": [\n'
        '    "<point 1>",\n'
        '    "<point 2>"\n'
        "  ],\n"
        '  "summary": "<short paragraph summarizing how suitable the resume is for the job>"\n'
        "}}\n\n"
        "### RULES:\n"
        "- Output ONLY valid JSON.\n"
        "- score must be an integer (0-100).\n"
        "- No markdown, no explanations, no text outside JSON."
    )
])
