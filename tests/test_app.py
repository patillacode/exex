import json
from pathlib import Path

WORDS = Path(__file__).parent.parent / "app/static/words.json"


def test_index(client):
    assert client.get("/").status_code == 200


def test_health(client):
    assert client.get("/health").get_json()["status"] == "healthy"


def test_service_worker(client):
    r = client.get("/sw.js")
    assert r.status_code == 200
    assert "javascript" in r.mimetype


def test_words_clean():
    words = json.loads(WORDS.read_text(encoding="utf-8"))["words"]
    assert len(words) > 1000
    assert len(words) == len(set(words))
    assert all(w == w.upper() and w == w.strip() for w in words)
