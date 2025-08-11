from server.main import search

def test_search_filters():
    res = search(beds=3, max_price=700000, zipcode=None)
    assert isinstance(res, list)
    assert any(p["beds"] >= 3 and p["price"] <= 700000 for p in res)
