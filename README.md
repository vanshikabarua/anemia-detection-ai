# Anemia Detection using Deep Learning

# Overview
This project is a deep learning-based system for detecting anemia from conjunctiva images.
The model is trained to classify images into two categories: anemic and normal.
The model leverages transfer learning to improve performance on a limited dataset.

# Features
* Binary classification of anemia using image data
* Uses transfer learning with EfficientNetB0
* Backend API built using Flask
* Simple frontend interface for user interaction

# Model Details
* Base model: EfficientNetB0 (pretrained on ImageNet)
* Input shape: 224 × 224 × 3
* Architecture:
  * EfficientNetB0 (pretrained feature extractor)
  * Global Average Pooling 2D
  * Dropout (0.3)
  * Dense layer (1 unit, sigmoid activation)
* Loss function: Binary Crossentropy
* Optimizer: Adam
* Task: Binary classification (Anemic vs Normal)
* Transfer learning with frozen base layers

# Dataset
The dataset is sourced from Kaggle and consists of conjunctiva images labeled into two classes:
* Anemic
* Normal

# Project Structure
* backend/ → Flask backend
* frontend/ → User interface
* ml_model/ → Model training code and trained model

# How to Run
1. Install dependencies:
   pip install -r requirements.txt
2. Run the backend:
   python flask_app.py
3. Open in browser:
   http://localhost:5000

# Author

Vanshika Barua
