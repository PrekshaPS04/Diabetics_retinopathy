import numpy as np
from PIL import Image
import tensorflow as tf

# Load your trained model
model = tf.keras.models.load_model("model.h5")  
# ⚠️ Make sure model.h5 is in the same folder

# Preprocess image
def preprocess_image(image):
    image = image.resize((224, 224))   # change if your model uses different size
    image = np.array(image) / 255.0
    image = np.expand_dims(image, axis=0)
    return image

# Predict
def predict_image(image):
    processed = preprocess_image(image)
    prediction = model.predict(processed)

    result = np.argmax(prediction)

    # Modify based on your classes
    classes = ["No DR", "Mild", "Moderate", "Severe", "Proliferative DR"]

    return classes[result]