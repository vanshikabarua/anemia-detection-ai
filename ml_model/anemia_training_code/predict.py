# prediction.py
import tensorflow as tf
from tensorflow.keras.preprocessing import image
from tensorflow.keras.applications.efficientnet import preprocess_input
import numpy as np

# Load the trained model (expects model_anemia.keras in the same folder)
MODEL_PATH = "models/best_model_v3.h5"
model = tf.keras.models.load_model(MODEL_PATH)

IMG_SIZE = 224

def predict_image(img_path):
    """
    Load image from disk, preprocess for EfficientNetB0, and return prediction string.
    Returns "Anemic" or "Normal".
    """
    # Load and resize
    img = image.load_img(img_path, target_size=(IMG_SIZE, IMG_SIZE))
    img_array = image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)

    # EfficientNet preprocessing
    img_array = preprocess_input(img_array)

    # Model inference
    pred = model.predict(img_array, verbose=0)[0][0]

    # Binary threshold
    return "Anemic" if pred > 0.5 else "Normal"
