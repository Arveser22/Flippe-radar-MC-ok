from flask import Flask, render_template_string
import requests
from bs4 import BeautifulSoup
import re
from datetime import datetime

app = Flask(__name__)

# Søkeord som indikerer "flippepotensial"
KEYWORDS = ["dødsbo", "billig", "prisantydning", "må bort", "rask avgjørelse", "rimelig", "høstpris", "lav pris"]

# Populære merker
BRANDS = ["Yamaha", "Kawasaki", "Honda", "Suzuki", "BMW", "Ducati", "KTM", "Triumph", "Harley"]

def get_ads():
    url = "https://www.finn.no/mc/all/search.html?sort=PRICE_ASC"
    r = requests.get(url)
    soup = BeautifulSoup(r.text, "html.parser")

    ads = []
    for ad in soup.select("article"):
        title_elem = ad.select_one("a")
        if not title_elem:
            continue
        title = title_elem.text.strip()
        link = title_elem["href"]

        desc_elem = ad.select_one("p")
        desc = desc_elem.text.strip().lower() if desc_elem else ""

        price_elem = ad.select_one("div[data-testid='price']")
        price = price_elem.text.strip() if price_elem else "Ukjent"

        image_elem = ad.select_one("img")
        image = image_elem["src"] if image_elem else ""

        # vurder score
        score = 0
        for brand in BRANDS:
            if brand.lower() in title.lower():
                score += 10
        for kw in KEYWORDS:
            if kw in desc:
                score += 20

        if score > 0:
            ads.append({
                "title": title,
                "price": price,
                "link": link,
                "image": image,
                "score": score
            })

    return sorted(ads, key=lambda x: x["score"], reverse=True)[:20]

@app.route("/")
def index():
    ads = get_ads()
    html = """
    <html>
    <head>
        <title>FlippeRadar MC</title>
        <style>
            body { font-family: Arial; background: #111; color: #fff; text-align: center; }
            .card { background: #222; margin: 10px; padding: 10px; border-radius: 10px; display: inline-block; width: 280px; vertical-align: top; }
            img { width: 100%; border-radius: 10px; }
            a { color: #00bfff; text-decoration: none; }
            h3 { margin: 5px 0; }
        </style>
    </head>
    <body>
        <h1>🏍️ FlippeRadar MC</h1>
        <p>Sist oppdatert: {{time}}</p>
        {% for ad in ads %}
            <div class="card">
                <img src="{{ad.image}}">
                <h3>{{ad.title}}</h3>
                <p>{{ad.price}}</p>
                <p>Score: {{ad.score}}</p>
                <a href="{{ad.link}}" target="_blank">Se annonse</a>
            </div>
        {% endfor %}
    </body>
    </html>
    """
    return render_template_string(html, ads=ads, time=datetime.now().strftime("%H:%M:%S"))

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
