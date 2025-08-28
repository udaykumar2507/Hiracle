from flask import Flask, request, jsonify,Blueprint
import fitz 
import os
from dotenv import load_dotenv
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_google_genai import GoogleGenerativeAIEmbeddings
from langchain_groq import ChatGroq
from utils import promptTemplate, stringToJSON

app = Flask(__name__)
api_base = Blueprint("app", __name__,url_prefix="/api/base")
load_dotenv()

GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")


embedding_model = GoogleGenerativeAIEmbeddings(model="models/embedding-001",google_api_key=GOOGLE_API_KEY)

conditioned_llm = ChatGroq(temperature=0,model_name="LLaMA3-8b-8192",groq_api_key=GROQ_API_KEY) 


splitter = RecursiveCharacterTextSplitter(chunk_size=1024, chunk_overlap=256)


@api_base.route("/", methods=["GET"])
def index():
    return jsonify({"message": "Welcome to AICruit"}),200

@api_base.route("/ats-report", methods=["POST"])
def ats_reporter():
    uploaded_file = request.files.get("file") # from the frontend no need of storing in the backend or db
    requirements = request.form.getlist("requirements") # from the record db
    
    if not uploaded_file:
        return jsonify({"error": "No file provided"}) , 400

    if not requirements:
        return jsonify({"error": "No requirements provided"}) , 400
    
    
    file_bytes = uploaded_file.read()
    doc = fitz.open(stream=file_bytes, filetype="pdf")
    text = "".join([page.get_text() for page in doc])
    joined_requirements = "\n".join(f"- {r}" for r in requirements)
    
    formatted_prompt = promptTemplate.ats_reporter_prompt.format(
        resume=text, 
        requirements=joined_requirements
    )
    
    response = conditioned_llm.invoke(formatted_prompt)
    parsed_list = stringToJSON.extract_json_from_response(response.content)
    
    
    return jsonify({
        "score": parsed_list.get("score"),
        "suitable_points": parsed_list.get("suitable_points"),
        "lacking_points": parsed_list.get("lacking_points"),
        "summary": parsed_list.get("summary")
    }) , 200


app.register_blueprint(api_base)
for rule in app.url_map.iter_rules():
    print(rule.endpoint, "->", rule.rule)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
