import openai
from openai import OpenAIError

# Replace this with your API key or use environment variables
openai.api_key = "Keyhere"

def check_api_key():
    try:
        # Simple request to verify the key
        models = openai.models.list()
        print("✅ API key is valid.")
        return True
    except OpenAIError as e:
        print("❌ Invalid API key or error occurred:")
        print(e)
        return False

if __name__ == "__main__":
    check_api_key()
