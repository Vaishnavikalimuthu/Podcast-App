import base64
import requests

SPOTIFY_CLIENT_ID = '2c02cc8bd9574585b4550d3d1d8a7c70'
SPOTIFY_CLIENT_SECRET = '89b825a43a34485a942a8a42247c3fc0'

def get_spotify_token():
    auth_str = f"{SPOTIFY_CLIENT_ID}:{SPOTIFY_CLIENT_SECRET}"
    b64_auth_str = base64.b64encode(auth_str.encode()).decode()

    headers = {
        "Authorization": f"Basic {b64_auth_str}",
        "Content-Type": "application/x-www-form-urlencoded"
    }
    data = {"grant_type": "client_credentials"}

    response = requests.post("https://accounts.spotify.com/api/token", headers=headers, data=data)
    return response.json().get("access_token")