#!/usr/bin/env python3
"""
Real Estate Agentic SaaS - Database Seeding Script
Seeds MongoDB with sample properties, agents, and clients
"""

import os
import sys
from datetime import datetime, timedelta
import random
from typing import List, Dict, Any

# Add the server directory to the path so we can import models
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'server'))

try:
    from pymongo import MongoClient
    from bson import ObjectId
except ImportError:
    print("PyMongo not installed. Install with: pip install pymongo")
    sys.exit(1)

# Database configuration
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "real_estate_agentic")

# Sample data
PROPERTY_TYPES = ["Single Family", "Condo", "Townhouse", "Multi-Family", "Land"]
AMENITIES = [
    "Pool", "Garden", "Garage", "Fireplace", "Hardwood Floors", 
    "Granite Countertops", "Stainless Steel Appliances", "Walk-in Closet",
    "Balcony", "Central AC", "Dishwasher", "Washer/Dryer"
]

ZIPCODES = [
    "10001", "10002", "10003", "10004", "10005", "10006", "10007", "10008",
    "10009", "10010", "10011", "10012", "10013", "10014", "10015", "10016"
]

def generate_property_data(count: int = 50) -> List[Dict[str, Any]]:
    """Generate realistic property data"""
    properties = []
    
    for i in range(count):
        # Generate realistic price based on bedrooms and location
        beds = random.choice([1, 2, 3, 4, 5])
        baths = max(1, beds - random.choice([0, 1]))
        sqft = random.randint(800, 4000)
        
        # Price calculation: base price + bedroom bonus + location factor
        base_price = 400000
        bedroom_bonus = beds * 150000
        location_factor = random.uniform(0.8, 1.4)
        price = int((base_price + bedroom_bonus) * location_factor)
        
        # Generate realistic address
        zipcode = random.choice(ZIPCODES)
        street_number = random.randint(100, 9999)
        street_names = ["Main St", "Oak Ave", "Pine Rd", "Elm St", "Maple Dr", "Cedar Ln"]
        street_name = random.choice(street_names)
        
        property_data = {
            "_id": ObjectId(),
            "property_id": f"prop_{i+1:03d}",
            "title": f"{beds}BR {random.choice(PROPERTY_TYPES)} in {zipcode}",
            "description": f"Beautiful {beds} bedroom, {baths} bathroom {random.choice(PROPERTY_TYPES).lower()} in prime location.",
            "price": price,
            "beds": beds,
            "baths": baths,
            "sqft": sqft,
            "property_type": random.choice(PROPERTY_TYPES),
            "zipcode": zipcode,
            "address": f"{street_number} {street_name}",
            "city": "New York",
            "state": "NY",
            "amenities": random.sample(AMENITIES, random.randint(3, 8)),
            "images": [
                f"https://picsum.photos/800/600?random={i*3}",
                f"https://picsum.photos/800/600?random={i*3+1}",
                f"https://picsum.photos/800/600?random={i*3+2}"
            ],
            "status": random.choice(["Active", "Pending", "Sold"]),
            "list_date": datetime.now() - timedelta(days=random.randint(1, 90)),
            "created_at": datetime.now(),
            "updated_at": datetime.now()
        }
        properties.append(property_data)
    
    return properties

def generate_agent_data(count: int = 10) -> List[Dict[str, Any]]:
    """Generate sample agent data"""
    agents = []
    
    first_names = ["Sarah", "Michael", "Jennifer", "David", "Lisa", "Robert", "Amanda", "James", "Jessica", "Christopher"]
    last_names = ["Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Anderson"]
    
    for i in range(count):
        agent_data = {
            "_id": ObjectId(),
            "agent_id": f"agent_{i+1:03d}",
            "first_name": random.choice(first_names),
            "last_name": random.choice(last_names),
            "email": f"agent{i+1}@realestate.com",
            "phone": f"+1-555-{random.randint(100, 999)}-{random.randint(1000, 9999)}",
            "license_number": f"NY{random.randint(100000, 999999)}",
            "specializations": random.sample(["Residential", "Commercial", "Luxury", "First-time Buyers"], random.randint(1, 3)),
            "experience_years": random.randint(1, 20),
            "rating": round(random.uniform(4.0, 5.0), 1),
            "total_sales": random.randint(10, 500),
            "created_at": datetime.now(),
            "updated_at": datetime.now()
        }
        agents.append(agent_data)
    
    return agents

def generate_client_data(count: int = 25) -> List[Dict[str, Any]]:
    """Generate sample client data"""
    clients = []
    
    first_names = ["John", "Emma", "Alex", "Sophia", "Daniel", "Olivia", "Matthew", "Ava", "Andrew", "Isabella"]
    last_names = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"]
    
    for i in range(count):
        client_data = {
            "_id": ObjectId(),
            "client_id": f"client_{i+1:03d}",
            "first_name": random.choice(first_names),
            "last_name": random.choice(last_names),
            "email": f"client{i+1}@email.com",
            "phone": f"+1-555-{random.randint(100, 999)}-{random.randint(1000, 9999)}",
            "preferences": {
                "min_beds": random.randint(1, 4),
                "max_price": random.randint(300000, 2000000),
                "preferred_zipcodes": random.sample(ZIPCODES, random.randint(1, 3)),
                "property_types": random.sample(PROPERTY_TYPES, random.randint(1, 3))
            },
            "status": random.choice(["Active", "Inactive", "Closed"]),
            "created_at": datetime.now(),
            "updated_at": datetime.now()
        }
        clients.append(client_data)
    
    return clients

def seed_database():
    """Main seeding function"""
    try:
        # Connect to MongoDB
        client = MongoClient(MONGO_URI)
        db = client[DB_NAME]
        
        print(f"Connected to MongoDB: {MONGO_URI}")
        print(f"Using database: {DB_NAME}")
        
        # Clear existing data
        print("Clearing existing data...")
        db.properties.delete_many({})
        db.agents.delete_many({})
        db.clients.delete_many({})
        
        # Generate and insert data
        print("Generating property data...")
        properties = generate_property_data(50)
        db.properties.insert_many(properties)
        print(f"✓ Inserted {len(properties)} properties")
        
        print("Generating agent data...")
        agents = generate_agent_data(10)
        db.agents.insert_many(agents)
        print(f"✓ Inserted {len(agents)} agents")
        
        print("Generating client data...")
        clients = generate_client_data(25)
        db.clients.insert_many(clients)
        print(f"✓ Inserted {len(clients)} clients")
        
        # Create indexes for better performance
        print("Creating database indexes...")
        db.properties.create_index("zipcode")
        db.properties.create_index("price")
        db.properties.create_index("beds")
        db.properties.create_index("status")
        db.agents.create_index("email")
        db.clients.create_index("email")
        
        print("✓ Database indexes created")
        
        # Print summary
        print("\n" + "="*50)
        print("SEEDING COMPLETE!")
        print("="*50)
        print(f"Properties: {db.properties.count_documents({})}")
        print(f"Agents: {db.agents.count_documents({})}")
        print(f"Clients: {db.clients.count_documents({})}")
        print("="*50)
        
        client.close()
        
    except Exception as e:
        print(f"Error seeding database: {e}")
        sys.exit(1)

if __name__ == "__main__":
    seed_database()
