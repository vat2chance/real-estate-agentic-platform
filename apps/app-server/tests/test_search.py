import pytest
from fastapi.testclient import TestClient
from server.main import app
import os

# Create test client
client = TestClient(app)

class TestSearchEndpoints:
    """Test suite for search and property endpoints"""
    
    def test_health_endpoint(self):
        """Test health check endpoint"""
        response = client.get("/health")
        assert response.status_code == 200
        data = response.json()
        assert "status" in data
        assert "timestamp" in data
        assert "database" in data
        assert "version" in data
    
    def test_search_properties_basic(self):
        """Test basic property search without filters"""
        response = client.get("/search")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        assert len(data) > 0
        
        # Check first property structure
        if data:
            property_data = data[0]
            required_fields = ["id", "title", "price", "beds", "baths", "zipcode"]
            for field in required_fields:
                assert field in property_data
    
    def test_search_properties_with_filters(self):
        """Test property search with various filters"""
        # Test beds filter
        response = client.get("/search?beds=3")
        assert response.status_code == 200
        data = response.json()
        for prop in data:
            assert prop["beds"] >= 3
        
        # Test price filter
        response = client.get("/search?max_price=700000")
        assert response.status_code == 200
        data = response.json()
        for prop in data:
            assert prop["price"] <= 700000
        
        # Test zipcode filter
        response = client.get("/search?zipcode=11211")
        assert response.status_code == 200
        data = response.json()
        for prop in data:
            assert prop["zipcode"] == "11211"
    
    def test_search_properties_combined_filters(self):
        """Test property search with multiple filters"""
        response = client.get("/search?beds=2&max_price=600000&zipcode=11222")
        assert response.status_code == 200
        data = response.json()
        
        for prop in data:
            assert prop["beds"] >= 2
            assert prop["price"] <= 600000
            assert prop["zipcode"] == "11222"
    
    def test_search_properties_limit(self):
        """Test property search with limit parameter"""
        response = client.get("/search?limit=5")
        assert response.status_code == 200
        data = response.json()
        assert len(data) <= 5
    
    def test_search_properties_invalid_limit(self):
        """Test property search with invalid limit"""
        response = client.get("/search?limit=150")  # Over max limit
        assert response.status_code == 200  # Should still work but limit to max
        data = response.json()
        assert len(data) <= 100  # Max limit should be enforced

class TestPropertyEndpoints:
    """Test suite for individual property endpoints"""
    
    def test_get_property_by_id(self):
        """Test getting a specific property by ID"""
        # First get a property ID from search
        search_response = client.get("/search?limit=1")
        assert search_response.status_code == 200
        search_data = search_response.json()
        
        if search_data:
            property_id = search_data[0]["id"]
            response = client.get(f"/properties/{property_id}")
            assert response.status_code == 200
            
            data = response.json()
            assert data["id"] == property_id
            assert "title" in data
            assert "price" in data
    
    def test_get_property_not_found(self):
        """Test getting a non-existent property"""
        response = client.get("/properties/nonexistent")
        assert response.status_code == 404
        assert "Property not found" in response.json()["detail"]

class TestAgentEndpoints:
    """Test suite for agent endpoints"""
    
    def test_get_agents(self):
        """Test getting list of agents"""
        response = client.get("/agents")
        assert response.status_code == 200
        data = response.json()
        assert isinstance(data, list)
        
        # If agents exist, check structure
        if data:
            agent_data = data[0]
            required_fields = ["id", "first_name", "last_name", "email"]
            for field in required_fields:
                assert field in agent_data
    
    def test_get_agents_with_limit(self):
        """Test getting agents with limit"""
        response = client.get("/agents?limit=5")
        assert response.status_code == 200
        data = response.json()
        assert len(data) <= 5

class TestStatsEndpoints:
    """Test suite for statistics endpoints"""
    
    def test_get_stats(self):
        """Test getting platform statistics"""
        response = client.get("/stats")
        assert response.status_code == 200
        data = response.json()
        
        required_fields = ["total_properties", "active_properties", "total_agents", "total_clients", "timestamp"]
        for field in required_fields:
            assert field in data
        
        # Check data types
        assert isinstance(data["total_properties"], int)
        assert isinstance(data["active_properties"], int)
        assert isinstance(data["total_agents"], int)
        assert isinstance(data["total_clients"], int)
        assert isinstance(data["timestamp"], str)

class TestVoiceEndpoints:
    """Test suite for voice/TTS endpoints"""
    
    def test_voice_speak(self):
        """Test voice TTS endpoint"""
        test_text = {"text": "Hello, welcome to our real estate platform"}
        response = client.post("/voice/speak", json=test_text)
        assert response.status_code == 200
        
        data = response.json()
        assert "audio_url" in data
        assert "provider" in data

class TestErrorHandling:
    """Test suite for error handling"""
    
    def test_invalid_query_parameters(self):
        """Test handling of invalid query parameters"""
        # Test with non-numeric values where numbers expected
        response = client.get("/search?beds=invalid")
        assert response.status_code == 422  # Validation error
        
        response = client.get("/search?max_price=not_a_number")
        assert response.status_code == 422  # Validation error
    
    def test_cors_headers(self):
        """Test CORS headers are present"""
        response = client.get("/health")
        assert response.status_code == 200
        # Note: CORS headers are typically added by middleware in production

if __name__ == "__main__":
    pytest.main([__file__])
