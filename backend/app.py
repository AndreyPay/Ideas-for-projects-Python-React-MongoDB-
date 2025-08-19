from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
import logging

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)

try:
    client = MongoClient("mongodb://mongodb:27017/", serverSelectionTimeoutMS=5000)
    db = client["lab8"]
    collection = db["items"]
    client.server_info() 
    logging.info("✅ Подключено к MongoDB")
except Exception as e:
    logging.error(f"❌ Ошибка подключения к MongoDB: {e}")

@app.route("/items", methods=["GET"])
def get_items():
    items = list(collection.find({}, {"_id": 0}))
    return jsonify(items)

@app.route("/items", methods=["POST"])
def add_item():
    data = request.json
    if not data.get("name"):
        return jsonify({"error": "Название не может быть пустым"}), 400
    collection.insert_one(data)
    return jsonify({"message": "Item added"}), 201

@app.route("/items", methods=["DELETE"])
def delete_item():
    data = request.json
    if not data.get("name"):
        return jsonify({"error": "Название не может быть пустым"}), 400
    collection.delete_one({"name": data["name"]})
    return jsonify({"message": "Item deleted"}), 200

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0")
