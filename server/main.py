from server.app import app

# Vercel serverless compatibility
app = app

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)