from flask import render_template, request, jsonify
from server.app import app, db
from server.models import Order
from server.menu_data import get_menu, validate_order_items
from server.send_message import send_whatsapp_order
import os
import logging

@app.route('/')
def index():
    """Main page with menu display and ordering interface"""
    return render_template('index.html')

@app.route('/menu', methods=['GET'])
def get_menu_api():
    """GET /menu - Return complete menu in JSON format"""
    try:
        menu_data = get_menu()
        return jsonify({
            "success": True,
            "menu": menu_data,
            "message": "Menu retrieved successfully"
        }), 200
    except Exception as e:
        logging.error(f"Error retrieving menu: {str(e)}")
        return jsonify({
            "success": False,
            "error": "Failed to retrieve menu",
            "message": str(e)
        }), 500

@app.route('/order', methods=['POST'])
def create_order():
    """POST /order - Validate items, handle quantities, and store order"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                "success": False,
                "error": "No data provided"
            }), 400
        
        # Extract order data
        customer_name = data.get('customer_name', '')
        customer_phone = data.get('customer_phone', '')
        table_number = data.get('table_number', '')
        items = data.get('items', [])
        
        if not items:
            return jsonify({
                "success": False,
                "error": "No items in order"
            }), 400
        
        # Validate order items
        validated_items, errors = validate_order_items(items)
        
        if errors:
            return jsonify({
                "success": False,
                "error": "Order validation failed",
                "details": errors
            }), 400
        
        # Create new order
        order = Order()
        order.customer_name = customer_name
        order.customer_phone = customer_phone
        order.table_number = table_number
        order.set_items(validated_items)
        order.calculate_total()
        
        # Save to database
        db.session.add(order)
        db.session.commit()
        
        # Send SMS notification to restaurant
        sms_result = None
        try:
            sms_result = send_whatsapp_order(order)
            logging.info(f"SMS notification result: {sms_result}")
        except Exception as e:
            logging.error(f"Failed to send SMS notification: {str(e)}")
            # Don't fail the order if SMS fails
        
        response_data = {
            "success": True,
            "order": order.to_dict(),
            "message": "Order created successfully"
        }
        
        # Include SMS status in response if available
        if sms_result:
            response_data["sms_notification"] = sms_result
        
        return jsonify(response_data), 201
        
    except Exception as e:
        logging.error(f"Error creating order: {str(e)}")
        db.session.rollback()
        return jsonify({
            "success": False,
            "error": "Failed to create order",
            "message": str(e)
        }), 500