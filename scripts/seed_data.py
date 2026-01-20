import asyncio
import sys
sys.path.append('/app/backend')

from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path
from datetime import datetime, timezone
import uuid
from passlib.context import CryptContext

ROOT_DIR = Path('/app/backend')
load_dotenv(ROOT_DIR / '.env')

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

async def seed_database():
    print("Seeding database...")
    
    await db.categories.delete_many({})
    await db.products.delete_many({})
    await db.users.delete_many({})
    
    categories = [
        {
            "id": str(uuid.uuid4()),
            "name": "Electronics",
            "description": "Latest gadgets and tech",
            "image_url": "https://images.pexels.com/photos/3646165/pexels-photo-3646165.jpeg",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Fashion",
            "description": "Trendy clothing and accessories",
            "image_url": "https://images.pexels.com/photos/8485650/pexels-photo-8485650.jpeg",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Home & Living",
            "description": "Beautiful home decor",
            "image_url": "https://images.pexels.com/photos/32913099/pexels-photo-32913099.jpeg",
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Beauty",
            "description": "Skincare and cosmetics",
            "image_url": "https://images.pexels.com/photos/34833648/pexels-photo-34833648.jpeg",
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    await db.categories.insert_many(categories)
    print(f"Created {len(categories)} categories")
    
    electronics_id = categories[0]["id"]
    fashion_id = categories[1]["id"]
    home_id = categories[2]["id"]
    beauty_id = categories[3]["id"]
    
    products = [
        {
            "id": str(uuid.uuid4()),
            "name": "Wireless Headphones",
            "description": "Premium noise-canceling wireless headphones with 30-hour battery life",
            "price": 199.99,
            "category_id": electronics_id,
            "image_url": "https://images.pexels.com/photos/29684687/pexels-photo-29684687.jpeg",
            "stock": 50,
            "rating": 4.5,
            "reviews_count": 128,
            "featured": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Smart Watch",
            "description": "Fitness tracker with heart rate monitor and GPS",
            "price": 299.99,
            "category_id": electronics_id,
            "image_url": "https://images.pexels.com/photos/5237706/pexels-photo-5237706.jpeg",
            "stock": 35,
            "rating": 4.7,
            "reviews_count": 89,
            "featured": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Portable Speaker",
            "description": "Waterproof Bluetooth speaker with 360° sound",
            "price": 79.99,
            "category_id": electronics_id,
            "image_url": "https://images.pexels.com/photos/28055254/pexels-photo-28055254.jpeg",
            "stock": 100,
            "rating": 4.3,
            "reviews_count": 256,
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Laptop Stand",
            "description": "Ergonomic aluminum laptop stand with cooling",
            "price": 49.99,
            "category_id": electronics_id,
            "image_url": "https://images.pexels.com/photos/6688574/pexels-photo-6688574.jpeg",
            "stock": 75,
            "rating": 4.6,
            "reviews_count": 167,
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Designer Handbag",
            "description": "Luxury leather handbag with gold accents",
            "price": 349.99,
            "category_id": fashion_id,
            "image_url": "https://images.pexels.com/photos/8485650/pexels-photo-8485650.jpeg",
            "stock": 25,
            "rating": 4.8,
            "reviews_count": 94,
            "featured": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Sneakers",
            "description": "Comfortable running sneakers with cushioned sole",
            "price": 129.99,
            "category_id": fashion_id,
            "image_url": "https://images.pexels.com/photos/5237706/pexels-photo-5237706.jpeg",
            "stock": 60,
            "rating": 4.4,
            "reviews_count": 201,
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Sunglasses",
            "description": "UV protection designer sunglasses",
            "price": 159.99,
            "category_id": fashion_id,
            "image_url": "https://images.pexels.com/photos/29684687/pexels-photo-29684687.jpeg",
            "stock": 45,
            "rating": 4.2,
            "reviews_count": 78,
            "featured": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Scented Candles Set",
            "description": "Premium aromatherapy candles - set of 3",
            "price": 39.99,
            "category_id": home_id,
            "image_url": "https://images.pexels.com/photos/32913099/pexels-photo-32913099.jpeg",
            "stock": 120,
            "rating": 4.7,
            "reviews_count": 312,
            "featured": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Throw Pillows",
            "description": "Soft decorative cushions - set of 2",
            "price": 29.99,
            "category_id": home_id,
            "image_url": "https://images.pexels.com/photos/6688574/pexels-photo-6688574.jpeg",
            "stock": 85,
            "rating": 4.5,
            "reviews_count": 145,
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Wall Art Print",
            "description": "Modern abstract canvas wall art",
            "price": 89.99,
            "category_id": home_id,
            "image_url": "https://images.pexels.com/photos/28055254/pexels-photo-28055254.jpeg",
            "stock": 40,
            "rating": 4.6,
            "reviews_count": 89,
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Skincare Set",
            "description": "Complete daily skincare routine - 5 products",
            "price": 119.99,
            "category_id": beauty_id,
            "image_url": "https://images.pexels.com/photos/34833648/pexels-photo-34833648.jpeg",
            "stock": 55,
            "rating": 4.8,
            "reviews_count": 234,
            "featured": True,
            "created_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Face Masks Pack",
            "description": "Hydrating sheet masks - pack of 10",
            "price": 24.99,
            "category_id": beauty_id,
            "image_url": "https://images.pexels.com/photos/29684687/pexels-photo-29684687.jpeg",
            "stock": 150,
            "rating": 4.3,
            "reviews_count": 421,
            "featured": False,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    await db.products.insert_many(products)
    print(f"Created {len(products)} products")
    
    admin_user = {
        "id": str(uuid.uuid4()),
        "email": "admin@shophub.com",
        "name": "Admin User",
        "password_hash": pwd_context.hash("admin123"),
        "role": "admin",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    demo_user = {
        "id": str(uuid.uuid4()),
        "email": "demo@example.com",
        "name": "Demo User",
        "password_hash": pwd_context.hash("demo123"),
        "role": "user",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.users.insert_many([admin_user, demo_user])
    print(f"Created 2 users")
    print("\nLogin Credentials:")
    print("Admin - Email: admin@shophub.com, Password: admin123")
    print("User - Email: demo@example.com, Password: demo123")
    
    print("\nDatabase seeded successfully!")
    client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
