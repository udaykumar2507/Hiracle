import json
import re
from typing import Dict, Any, Optional


def extract_json_from_response(llm_response: str) -> Dict[str, Any]:
    """
    Extract and parse JSON from LLM response with robust error handling.
    
    Args:
        llm_response: Raw string response from LLM
        
    Returns:
        Parsed JSON data as dictionary
        
    Raises:
        ValueError: If JSON cannot be extracted or parsed
    """
    if not llm_response or not isinstance(llm_response, str):
        raise ValueError("Empty or invalid response received")
    
    # Print the raw response for debugging
    print(f"Raw response: {llm_response[:500]}...")  # First 500 chars for debugging
    
    # Try multiple approaches to extract JSON
    json_data = None
    
    # Approach 1: Direct JSON parsing (if response is pure JSON)
    try:
        json_data = json.loads(llm_response)
        print("✅ Successfully parsed as direct JSON")
        return json_data
    except json.JSONDecodeError:
        pass  # Continue to other approaches
    
    # Approach 2: Extract JSON using regex pattern
    try:
        # Look for JSON object pattern
        json_pattern = r'\{[\s\S]*\}'
        matches = re.findall(json_pattern, llm_response)
        
        if matches:
            # Try each potential JSON string
            for match in matches:
                try:
                    json_data = json.loads(match)
                    print("✅ Successfully extracted JSON using regex")
                    return json_data
                except json.JSONDecodeError:
                    continue
        
        # If no JSON object found, look for JSON-like structures
        json_like_pattern = r'\"score\"\s*:\s*\d+[\s\S]*\"summary\"\s*:\s*\".*?\"'
        json_like_matches = re.findall(json_like_pattern, llm_response, re.IGNORECASE)
        
        if json_like_matches:
            # Try to reconstruct JSON
            for match in json_like_matches:
                try:
                    # Add braces if missing
                    if not match.strip().startswith('{'):
                        match = '{' + match
                    if not match.strip().endswith('}'):
                        match = match + '}'
                    
                    json_data = json.loads(match)
                    print("✅ Successfully reconstructed JSON from pattern")
                    return json_data
                except json.JSONDecodeError:
                    continue
    
    except Exception as e:
        print(f"Regex extraction failed: {e}")
    
    # Approach 3: Manual extraction for common LLM response formats
    try:
        # Look for key-value pairs in common formats
        score_match = re.search(r'\"score\"\s*:\s*(\d+)', llm_response, re.IGNORECASE)
        suitable_match = re.search(r'\"suitable_points\"\s*:\s*\[(.*?)\]', llm_response, re.DOTALL)
        lacking_match = re.search(r'\"lacking_points\"\s*:\s*\[(.*?)\]', llm_response, re.DOTALL)
        summary_match = re.search(r'\"summary\"\s*:\s*\"(.*?)\"', llm_response, re.DOTALL)
        
        if all([score_match, suitable_match, lacking_match, summary_match]):
            # Manually construct JSON
            score = int(score_match.group(1))
            
            # Extract suitable points
            suitable_str = suitable_match.group(1)
            suitable_points = [point.strip().strip('"') for point in suitable_str.split(',') if point.strip()]
            
            # Extract lacking points
            lacking_str = lacking_match.group(1)
            lacking_points = [point.strip().strip('"') for point in lacking_str.split(',') if point.strip()]
            
            summary = summary_match.group(1)
            
            json_data = {
                "score": score,
                "suitable_points": suitable_points,
                "lacking_points": lacking_points,
                "summary": summary
            }
            
            print("✅ Successfully manually constructed JSON")
            return json_data
            
    except Exception as e:
        print(f"Manual extraction failed: {e}")
    
    # If all approaches fail
    raise ValueError(f"No valid JSON could be extracted from response. Response content: {llm_response[:200]}...")

