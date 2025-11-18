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
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1754998659/mutton_ljejr9.jpg",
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
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755630404/rice_chiken_opyvyg.jpg",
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
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1754998714/veg_rice_ukfyuj.jpg",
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
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1754998725/chicken_777_g7uhrc.jpg",
                    "available": True
                },
                {
                    "id": "chicken_maharani",
                    "name": "Chicken Maharani",
                    "description": "Royal chicken curry with rich gravy and aromatic spices",
                    "price": 170.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1754999605/maharani_dc3n3k.jpg",
                    "available": True
                },
                {
                    "id": "chicken_mongolian",
                    "name": "Chicken Mongolian",
                    "description": "Indo-Chinese style chicken with vegetables in savory sauce",
                    "price": 165.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1754998747/chiken_mangolian_ttucy6.jpg",
                    "available": True
                },
                {
                    "id": "chicken_65",
                    "name": "Chicken 65",
                    "description": "Deep-fried spicy chicken pieces with curry leaves and green chilies",
                    "price": 150.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1754998746/65_c3uele.jpg",
                    "available": True
                },
                {
                    "id": "Chinese_chicken_chilli",
                    "name": "Chinese_chicken_chilli",
                    "description": "Indo-Chinese chicken with bell peppers in spicy sauce",
                    "price": 155.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1754998748/chiken_chinese_ltbjpr.webp",
                    "available": True
                },
                {
                    "id": "chicken_japan",
                    "name": "Chicken Japan",
                    "description": "Fusion chicken dish with Japanese-inspired flavors",
                    "price": 175.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755631563/japan_chiken_frltuk.jpg",
                    "available": True
                }
            ]
        },
        {
            "id": "mutton_specials",
            "name": "Mutton Specials",
            "items": [
                {
                    "id": "mutton_sukka",
                    "name": "Mutton Sukka",
                    "description": "Dry roasted mutton with coconut, spices and curry leaves",
                    "price": 190.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755631563/chukka_k6feoz.jpg",
                    "available": True
                },
                {
                    "id": "mutton_varuval",
                    "name": "Mutton Varuval",
                    "description": "South Indian style dry mutton fry with aromatic spices",
                    "price": 185.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755631154/mutton_fry_wu186b.jpg",
                    "available": True
                }
            ]
        },
        {
            "id": "starters",
            "name": "Starters",
            "items": [
                {
                    "id": "kola_urundai",
                    "name": "Kola Urundai",
                    "description": "Traditional South Indian meatballs with spices and herbs",
                    "price": 130.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755631410/kolA_URUDA_zibrrm.jpg",
                    "available": True
                }
            ]
        },
        {
            "id": "tandoor",
            "name": "Tandoor",
            "items": [
                {
                    "id": "tandoori_chicken",
                    "name": "Tandoori Chicken",
                    "description": "Clay oven roasted chicken marinated in yogurt and spices",
                    "price": 180.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755631388/tandoori_xsxpin.jpg",
                    "available": True
                },
                {
                    "id": "chicken_tikka",
                    "name": "Chicken Tikka",
                    "description": "Boneless chicken pieces grilled in tandoor with mint chutney",
                    "price": 170.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755000402/chiken_tikka_w0zaf7.jpg",
                    "available": True
                }
            ]
        },
        {
            "id": "breads",
            "name": "Breads",
            "items": [
                {
                    "id": "butter_naan",
                    "name": "Butter Naan",
                    "description": "Soft leavened bread brushed with butter",
                    "price": 45.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755000402/butter_nan_zbft7c.jpg",
                    "available": True
                },
                {
                    "id": "garlic_naan",
                    "name": "Garlic Naan",
                    "description": "Naan bread topped with fresh garlic and herbs",
                    "price": 50.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755631154/garlic_o8xlls.jpg",
                    "available": True
                },
                {
                    "id": "tandoori_roti",
                    "name": "Tandoori Roti",
                    "description": "Whole wheat bread cooked in tandoor",
                    "price": 35.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755631154/tandoori_roti_v9ipe0.jpg",
                    "available": True
                },
                {
                    "id": "wheat_parotta",
                    "name": "Wheat Parotta",
                    "description": "Layered wheat bread with ghee",
                    "price": 40.0,
                    "image": "https://res.cloudinary.com/dh2tduhaq/image/upload/v1755631154/wheeat_porota_qfeayx.jpg",
                    "available": True
                }
            ]
        }
    ]
}

def get_menu():
    """Return the complete menu data"""
    return MENU_DATA

def get_item_by_id(item_id):
    """Find menu item by ID across all categories"""
    for category in MENU_DATA["categories"]:
        for item in category["items"]:
            if item["id"] == item_id:
                return item
    return None

def validate_order_items(order_items):
    """Validate that all items in order exist and are available"""
    validated_items = []
    errors = []
    
    for order_item in order_items:
        item_id = order_item.get("id")
        quantity = order_item.get("quantity", 1)
        
        if not item_id:
            errors.append("Item ID is required")
            continue
            
        menu_item = get_item_by_id(item_id)
        if not menu_item:
            errors.append(f"Item '{item_id}' not found in menu")
            continue
            
        if not menu_item.get("available", False):
            errors.append(f"Item '{menu_item['name']}' is currently unavailable")
            continue
            
        if quantity <= 0:
            errors.append(f"Invalid quantity for '{menu_item['name']}'")
            continue
            
        validated_items.append({
            "id": item_id,
            "name": menu_item["name"],
            "price": menu_item["price"],
            "quantity": quantity,
            "total": menu_item["price"] * quantity
        })
    
    return validated_items, errors
