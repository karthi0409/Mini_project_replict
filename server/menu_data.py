# Complete restaurant menu data
MENU_DATA = {
    "categories": [
        {
            "id": "biriyani",
            "name": "Biriyani",
            "items": [
                {
                    "id": "chicken_biriyani",
                    "name": "Chicken Biriyani",
                    "description": "Aromatic basmati rice cooked with tender chicken pieces and authentic spices",
                    "price": 180.0,
                    "image": "https://images.pexels.com/photos/9609844/pexels-photo-9609844.jpeg?auto=compress&cs=tinysrgb&w=400",
                    "available": True
                },
                {
                    "id": "mutton_biriyani",
                    "name": "Mutton Biriyani",
                    "description": "Premium basmati rice with succulent mutton pieces and traditional biriyani spices",
                    "price": 220.0,
                    "image": "https://images.pexels.com/photos/11492086/pexels-photo-11492086.jpeg?auto=compress&cs=tinysrgb&w=400",
                    "available": True
                }
            ]
        },
        {
            "id": "rice_dishes",
            "name": "Rice Dishes",
            "items": [
                {
                    "id": "chicken_fried_rice",
                    "name": "Chicken Fried Rice",
                    "description": "Wok-tossed rice with chicken, vegetables and aromatic spices",
                    "price": 140.0,
                    "image": "https://images.pexels.com/photos/2456435/pexels-photo-2456435.jpeg?auto=compress&cs=tinysrgb&w=400",
                    "available": True
                },
                {
                    "id": "egg_fried_rice",
                    "name": "Egg Fried Rice",
                    "description": "Classic fried rice with scrambled eggs and mixed vegetables",
                    "price": 120.0,
                    "image": "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=400",
                    "available": True
                },
                {
                    "id": "veg_fried_rice",
                    "name": "Vegetable Fried Rice",
                    "description": "Healthy rice dish with fresh mixed vegetables and spices",
                    "price": 100.0,
                    "image": "https://images.pexels.com/photos/1630309/pexels-photo-1630309.jpeg?auto=compress&cs=tinysrgb&w=400",
                    "available": True
                }
            ]
        },
        {
            "id": "chicken_specials",
            "name": "Chicken Specials",
            "items": [
                {
                    "id": "chicken_777",
                    "name": "Chicken 777",
                    "description": "Spicy chicken preparation with special 777 sauce and herbs",
                    "price": 160.0,
                    "image": "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400",
                    "available": True
                },
                {
                    "id": "chicken_maharani",
                    "name": "Chicken Maharani",
                    "description": "Royal chicken curry with rich gravy and aromatic spices",
                    "price": 170.0,
                    "image": "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400",
                    "available": True
                }
            ]
        }
    ]
}

def get_menu():
    """Return the complete menu data"""
    return MENU_DATA

def validate_order_items(items):
    """Validate order items against menu data"""
    validated_items = []
    errors = []
    
    # Build a lookup dictionary for faster item validation
    item_lookup = {}
    for category in MENU_DATA["categories"]:
        for item in category["items"]:
            item_lookup[item["id"]] = item
    
    for order_item in items:
        item_id = order_item.get("id")
        quantity = order_item.get("quantity", 1)
        
        if not item_id:
            errors.append("Item ID is required")
            continue
            
        if item_id not in item_lookup:
            errors.append(f"Item '{item_id}' not found in menu")
            continue
            
        menu_item = item_lookup[item_id]
        
        if not menu_item.get("available", False):
            errors.append(f"Item '{menu_item['name']}' is not available")
            continue
            
        # Calculate total for this item
        item_total = menu_item["price"] * quantity
        
        validated_item = {
            "id": item_id,
            "name": menu_item["name"],
            "price": menu_item["price"],
            "quantity": quantity,
            "total": item_total
        }
        
        validated_items.append(validated_item)
    
    return validated_items, errors