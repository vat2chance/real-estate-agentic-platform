from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
from datetime import datetime
import logging

# Database imports
try:
    from pymongo import MongoClient
    from bson import ObjectId
    MONGODB_AVAILABLE = True
except ImportError:
    MONGODB_AVAILABLE = False
    print("Warning: PyMongo not available, using mock data")

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Real Estate Agentic SaaS API",
    description="AI-powered real estate platform API",
    version="0.2.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database connection
def get_database():
    if not MONGODB_AVAILABLE:
        return None
    
    try:
        mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017")
        client = MongoClient(mongo_uri)
        db = client.get_database(os.getenv("DB_NAME", "real_estate_agentic"))
        return db
    except Exception as e:
        logger.error(f"Database connection failed: {e}")
        return None

# Pydantic models
class SearchQuery(BaseModel):
    beds: Optional[int] = None
    max_price: Optional[int] = None
    zipcode: Optional[str] = None
    property_type: Optional[str] = None
    min_price: Optional[int] = None
    baths: Optional[int] = None

class PropertyResponse(BaseModel):
    id: str
    title: str
    price: int
    beds: int
    baths: int
    sqft: int
    property_type: str
    zipcode: str
    address: str
    city: str
    state: str
    amenities: List[str]
    images: List[str]
    status: str
    list_date: datetime

class TTSRequest(BaseModel):
    text: str

class AgentResponse(BaseModel):
    id: str
    first_name: str
    last_name: str
    email: str
    phone: str
    license_number: str
    specializations: List[str]
    experience_years: int
    rating: float
    total_sales: int

class ClientResponse(BaseModel):
    id: str
    first_name: str
    last_name: str
    email: str
    phone: str
    preferences: Dict[str, Any]
    status: str

# Health check endpoint
@app.get("/health")
def health():
    db = get_database()
    db_status = "connected" if db is not None else "disconnected"
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "database": db_status,
        "version": "0.2.0"
    }

# Property search endpoint
@app.get("/search", response_model=List[PropertyResponse])
async def search_properties(
    beds: Optional[int] = Query(None, description="Minimum number of bedrooms"),
    max_price: Optional[int] = Query(None, description="Maximum price"),
    min_price: Optional[int] = Query(None, description="Minimum price"),
    zipcode: Optional[str] = Query(None, description="ZIP code"),
    property_type: Optional[str] = Query(None, description="Property type"),
    baths: Optional[int] = Query(None, description="Minimum number of bathrooms"),
    limit: int = Query(20, description="Maximum number of results", le=100)
):
    """Search properties with various filters"""
    
    db = get_database()
    if db is not None:
        try:
            # Build MongoDB query
            query = {}
            
            if beds is not None:
                query["beds"] = {"$gte": beds}
            if baths is not None:
                query["baths"] = {"$gte": baths}
            if max_price is not None:
                query["price"] = query.get("price", {})
                query["price"]["$lte"] = max_price
            if min_price is not None:
                query["price"] = query.get("price", {})
                query["price"]["$gte"] = min_price
            if zipcode:
                query["zipcode"] = zipcode
            if property_type:
                query["property_type"] = property_type
            
            # Execute query
            cursor = db.properties.find(query).limit(limit)
            properties = list(cursor)
            
            # Convert MongoDB documents to response format
            results = []
            for prop in properties:
                results.append(PropertyResponse(
                    id=str(prop["_id"]),
                    title=prop["title"],
                    price=prop["price"],
                    beds=prop["beds"],
                    baths=prop["baths"],
                    sqft=prop.get("sqft", 0),
                    property_type=prop["property_type"],
                    zipcode=prop["zipcode"],
                    address=prop["address"],
                    city=prop["city"],
                    state=prop["state"],
                    amenities=prop.get("amenities", []),
                    images=prop.get("images", []),
                    status=prop["status"],
                    list_date=prop["list_date"]
                ))
            
            return results
            
        except Exception as e:
            logger.error(f"Database search error: {e}")
            raise HTTPException(status_code=500, detail="Database search failed")
    
    # Fallback to mock data if database unavailable
    logger.warning("Using mock data - database unavailable")
    sample = [
        {"id": "prop_1", "title": "Modern 3BR in 11211", "price": 695000, "beds": 3, "baths": 2, "sqft": 1800, "property_type": "Condo", "zipcode": "11211", "address": "123 Main St", "city": "New York", "state": "NY", "amenities": ["Pool", "Garden"], "images": [], "status": "Active", "list_date": datetime.now()},
        {"id": "prop_2", "title": "Cozy 2BR near park", "price": 520000, "beds": 2, "baths": 1, "sqft": 1200, "property_type": "Townhouse", "zipcode": "11222", "address": "456 Oak Ave", "city": "New York", "state": "NY", "amenities": ["Fireplace"], "images": [], "status": "Active", "list_date": datetime.now()}
    ]
    
    # Apply filters to mock data
    results = []
    for p in sample:
        if (beds is None or p["beds"] >= beds) and \
           (baths is None or p["baths"] >= baths) and \
           (max_price is None or p["price"] <= max_price) and \
           (min_price is None or p["price"] >= min_price) and \
           (zipcode is None or p["zipcode"] == zipcode) and \
           (property_type is None or p["property_type"] == property_type):
            results.append(PropertyResponse(**p))
    
    return results[:limit]

# Get property by ID
@app.get("/properties/{property_id}", response_model=PropertyResponse)
async def get_property(property_id: str):
    """Get detailed information about a specific property"""
    
    db = get_database()
    if db is not None:
        try:
            # Try to find by ObjectId first
            try:
                obj_id = ObjectId(property_id)
                property_doc = db.properties.find_one({"_id": obj_id})
            except:
                # If not ObjectId, try by property_id field
                property_doc = db.properties.find_one({"property_id": property_id})
            
            if not property_doc:
                raise HTTPException(status_code=404, detail="Property not found")
            
            return PropertyResponse(
                id=str(property_doc["_id"]),
                title=property_doc["title"],
                price=property_doc["price"],
                beds=property_doc["beds"],
                baths=property_doc["baths"],
                sqft=property_doc.get("sqft", 0),
                property_type=property_doc["property_type"],
                zipcode=property_doc["zipcode"],
                address=property_doc["address"],
                city=property_doc["city"],
                state=property_doc["state"],
                amenities=property_doc.get("amenities", []),
                images=property_doc.get("images", []),
                status=property_doc["status"],
                list_date=property_doc["list_date"]
            )
            
        except Exception as e:
            logger.error(f"Database error: {e}")
            raise HTTPException(status_code=500, detail="Database error")
    
    # Fallback to mock data
    raise HTTPException(status_code=404, detail="Property not found")

# Get all agents
@app.get("/agents", response_model=List[AgentResponse])
async def get_agents(limit: int = Query(20, description="Maximum number of results", le=100)):
    """Get list of real estate agents"""
    
    db = get_database()
    if db is not None:
        try:
            cursor = db.agents.find().limit(limit)
            agents = list(cursor)
            
            results = []
            for agent in agents:
                results.append(AgentResponse(
                    id=str(agent["_id"]),
                    first_name=agent["first_name"],
                    last_name=agent["last_name"],
                    email=agent["email"],
                    phone=agent["phone"],
                    license_number=agent["license_number"],
                    specializations=agent["specializations"],
                    experience_years=agent["experience_years"],
                    rating=agent["rating"],
                    total_sales=agent["total_sales"]
                ))
            
            return results
            
        except Exception as e:
            logger.error(f"Database error: {e}")
            raise HTTPException(status_code=500, detail="Database error")
    
    # Fallback to mock data
    return []

# Voice/TTS endpoint
@app.post("/voice/speak")
async def voice_speak(req: TTSRequest):
    """Convert text to speech"""
    if not os.getenv("ELEVENLABS_API_KEY"):
        return {"audio_url": "/mock/audio/welcome.mp3", "provider": "mock"}
    # Real integration would stream or return a presigned URL
    return {"audio_url": "/api/elevenlabs/stream", "provider": "elevenlabs"}

# Statistics endpoint
@app.get("/stats")
async def get_stats():
    """Get platform statistics"""
    db = get_database()
    
    if db is not None:
        try:
            total_properties = db.properties.count_documents({})
            active_properties = db.properties.count_documents({"status": "Active"})
            total_agents = db.agents.count_documents({})
            total_clients = db.clients.count_documents({})
            
            return {
                "total_properties": total_properties,
                "active_properties": active_properties,
                "total_agents": total_agents,
                "total_clients": total_clients,
                "timestamp": datetime.now().isoformat()
            }
        except Exception as e:
            logger.error(f"Stats error: {e}")
            return {"error": "Unable to fetch statistics"}
    
    # Fallback stats
    return {
        "total_properties": 2,
        "active_properties": 2,
        "total_agents": 0,
        "total_clients": 0,
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
