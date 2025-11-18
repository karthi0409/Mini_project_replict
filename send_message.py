from twilio.rest import Client
import logging
import time
import os

# ✅ Load Twilio credentials from environment variables
# (These will NOT go to GitHub)
TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN")
TWILIO_PHONE_NUMBER = os.getenv("TWILIO_PHONE_NUMBER")   # Add in .env

def send_whatsapp_order(order, phone_number="+917010583023"):
    """Send order details via SMS to Indian number using Twilio"""
    try:
        # Initialize client using environment variables
        client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)

        message_text = format_order_message_sms(order)

        # Ensure number has +91
        if not phone_number.startswith("+91"):
            formatted_number = f"+91{phone_number}"
        else:
            formatted_number = phone_number

        logging.info(f"Sending SMS to: {formatted_number}")
        logging.info(f"Message content: {message_text}")

        message = client.messages.create(
            body=message_text,
            from_=TWILIO_PHONE_NUMBER,
            to=formatted_number
        )

        logging.info(f"SMS sent successfully - SID: {message.sid}, Status: {message.status}")

        time.sleep(2)
        updated_message = client.messages(message.sid).fetch()
        logging.info(f"Updated message status: {updated_message.status}, Error: {updated_message.error_code}")

        return {
            "success": True,
            "message_sid": message.sid,
            "status": updated_message.status,
            "to_number": formatted_number,
            "method": "SMS",
            "error_code": updated_message.error_code
        }

    except Exception as e:
        logging.error(f"SMS send error: {str(e)}")
        return {"success": False, "error": str(e)}


def format_order_message_sms(order):
    """Format order details into a simple SMS message"""
    items = order.get_items()
    message = f"NEW ORDER #{order.id}\n"
    message += f"Name: {order.customer_name}\n"
    message += f"Phone: {order.customer_phone}\n"
    message += f"Table: {order.table_number}\n"
    message += f"Time: {order.created_at.strftime('%d/%m %I:%M%p')}\n\n"

    message += "ITEMS:\n"
    for item in items:
        message += f"- {item['name']} x{item['quantity']} = Rs.{item['total']:.0f}\n"

    message += f"\nTOTAL: Rs.{order.total_amount:.0f}\n"
    message += "Status: CONFIRMED\n"

    return message
