from datetime import datetime

from flask import Flask, render_template, send_from_directory


def create_app(test_config=None):
    app = Flask(__name__)
    if test_config:
        app.config.update(test_config)

    @app.route("/")
    def index():
        return render_template("index.html")

    @app.route("/sw.js")
    def service_worker():
        # Served from the root so its scope covers the whole site.
        resp = send_from_directory(app.static_folder, "sw.js")
        resp.headers["Cache-Control"] = "no-cache"
        return resp

    @app.route("/health")
    def health():
        return {"status": "healthy", "timestamp": datetime.now().isoformat()}

    return app
