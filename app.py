import numpy as np
from PIL import Image
import tensorflow as tf

import os
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Wrap model loading in try/except so backend can run even if model.h5 is missing
model_path = "model.h5"
if os.path.exists(model_path):
    model = tf.keras.models.load_model(model_path)
    print("Model loaded successfully.")
else:
    model = None
    print(f"Warning: {model_path} not found. Predictions will return a fallback message.")

# Preprocess image
def preprocess_image(image):
    image = image.resize((224, 224))  # change if needed
    image = np.array(image) / 255.0
    image = np.expand_dims(image, axis=0)
    return image

# Class labels (edit if needed)
classes = ["No DR", "Mild", "Moderate", "Severe", "Proliferative DR"]

@app.route("/api/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No image provided"}), 400
    
    file = request.files["image"]
    if file.filename == "":
        return jsonify({"error": "No selected file"}), 400

    try:
        image = Image.open(file.stream).convert('RGB')
        
        if model is None:
            import random
            result = random.choice(classes)
            confidence = random.uniform(0.6, 0.99)
            return jsonify({
                "prediction": result,
                "confidence": confidence,
                "success": True,
                "warning": "Mock prediction (model.h5 not found)"
            })

        processed = preprocess_image(image)
        prediction = model.predict(processed)
        # Using native float conversion for JSON compatibility
        confidence = float(np.max(prediction))
        result = classes[np.argmax(prediction)]

        return jsonify({
            "prediction": result,
            "confidence": confidence,
            "success": True
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)