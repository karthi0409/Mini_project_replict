import sys
import os

# Add the server directory to the path so we can import modules
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'server'))

from server.app import app

# Vercel serverless function handler
def handler(event, context):
    return app(event, context)

# Export the Flask app for Vercel
# This is required for Vercel to recognize the WSGI application
app = app

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)