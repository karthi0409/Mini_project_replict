import os
from twilio.rest import Client

TWILIO_ACCOUNT_SID = os.environ.get("TWILIO_ACCOUNT_SID")
TWILIO_AUTH_TOKEN = os.environ.get("TWILIO_AUTH_TOKEN")
TWILIO_PHONE_NUMBER = os.environ.get("TWILIO_PHONE_NUMBER")

def send_whatsapp_order(order, phone_number="7010583023"):
    """Send order details via SMS to Indian number using Twilio"""
    try:
        client = Client(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN)
        
        # Format order message (keep it concise for SMS)
        message_text = format_order_message_sms(order)
        
        # Ensure proper phone number formatting for India
        if phone_number.startswith('91'):
            formatted_number = f'+{phone_number}'
        elif phone_number.startswith('+91'):
            formatted_number = phone_number
        else:
            formatted_number = f'+91{phone_number}'
        
        import logging
        logging.info(f"Sending SMS to: {formatted_number}")
        logging.info(f"Message content: {message_text}")
        
        # Send SMS directly to Indian number
        message = client.messages.create(
            body=message_text,
            from_=TWILIO_PHONE_NUMBER,
            to=formatted_number
        )
        
        logging.info(f"SMS sent successfully - SID: {message.sid}, Status: {message.status}, To: {formatted_number}")
        
        # Also check message status after sending
        import time
        time.sleep(2)  # Wait 2 seconds then check status
        if message.sid:
            updated_message = client.messages(message.sid).fetch()
            logging.info(f"Updated message status: {updated_message.status}, Error: {updated_message.error_code}")
            
            return {
                'success': True,
                'message_sid': message.sid,
                'status': updated_message.status,
                'method': 'SMS',
                'to_number': formatted_number,
                'error_code': updated_message.error_code
            }
        else:
            return {
                'success': False,
                'error': 'No message SID returned'
            }
        
    except Exception as e:
        import logging
        logging.error(f"SMS send error: {str(e)}")
        return {
            'success': False,
            'error': str(e)
        }

def format_order_message_sms(order):
    """Format order details into a simple SMS message without emojis"""
    items = order.get_items()
    
    # Simple text message without emojis for better SMS delivery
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
    
    if order.table_number.lower() == 'takeaway':
        message += "Please prepare order for takeaway."
    else:
        message += f"Please prepare order for Table {order.table_number}."
    
    return message