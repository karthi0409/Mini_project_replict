from flask import Blueprint, render_template, request, jsonify
from models import Order
from extensions import db
from menu_data import get_menu, validate_order_items
from send_message import send_whatsapp_order
import logging

routes_bp = Blueprint("routes", __name__)

@routes_bp.route("/")
def index():
    return render_template("index.html")

@routes_bp.route("/menu", methods=["GET"])
def get_menu_api():
    try:
        menu_data = get_menu()
        return jsonify({"success": True, "menu": menu_data}), 200
    except Exception as e:
        logging.error(f"Error retrieving menu: {str(e)}")
        return jsonify({"success": False, "error": str(e)}), 500

@routes_bp.route("/order", methods=["POST"])
def create_order():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"success": False, "error": "No data provided"}), 400

        customer_name = data.get("customer_name", "")
        customer_phone = data.get("customer_phone", "")
        table_number = data.get("table_number", "")
        items = data.get("items", [])

        if not items:
            return jsonify({"success": False, "error": "No items in order"}), 400

        validated_items, errors = validate_order_items(items)
        if errors:
            return jsonify({"success": False, "error": "Order validation failed", "details": errors}), 400

        order = Order(
            customer_name=customer_name,
            customer_phone=customer_phone,
            table_number=table_number,
        )
        order.set_items(validated_items)
        order.calculate_total()

        db.session.add(order)
        db.session.commit()

        try:
            send_whatsapp_order(order)
        except Exception as e:
            logging.error(f"Failed to send SMS: {str(e)}")

        return jsonify({"success": True, "order": order.to_dict()}), 201
    except Exception as e:
        logging.error(f"Error creating order: {str(e)}")
        db.session.rollback()
        return jsonify({"success": False, "error": str(e)}), 500

@routes_bp.route("/orders", methods=["GET"])
def get_orders():
    try:
        orders = Order.query.order_by(Order.created_at.desc()).all()
        return jsonify({"success": True, "orders": [o.to_dict() for o in orders]}), 200
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500
