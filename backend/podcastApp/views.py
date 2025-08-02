from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
import requests

from .spotify import get_spotify_token 

import google.generativeai as genai
from django.conf import settings

genai.configure(api_key=settings.GEMINI_API_KEY)

@api_view(['GET'])
def spotify_podcast_search(request):
    query = request.GET.get('q')
    if not query:
        return Response({'error': 'Missing search query'}, status=status.HTTP_400_BAD_REQUEST)

    token = get_spotify_token()
    headers = {"Authorization": f"Bearer {token}"}
    params = {
        "q": query,
        "type": "show",  
        "market": "US",
        "limit": 10
    }

    url = "https://api.spotify.com/v1/search"
    response = requests.get(url, headers=headers, params=params)

    if response.status_code == 200:
        return Response(response.json())
    else:
        return Response({'error': 'Failed to fetch from Spotify'}, status=response.status_code)

@api_view(['GET'])
def spotify_podcast_episodes(request, show_id):
    token = get_spotify_token()
    headers = {"Authorization": f"Bearer {token}"}

    url = f"https://api.spotify.com/v1/shows/{show_id}/episodes"
    params = {
        "market": "US",
        "limit": 10
    }

    response = requests.get(url, headers=headers, params=params)

    if response.status_code == 200:
        return Response(response.json())
    else:
        return Response({'error': 'Failed to fetch episodes'}, status=response.status_code)
    

@api_view(['POST'])
def ask_podcast_question(request):
    description = request.data.get('description')
    question = request.data.get('question')

    if not description or not question:
        return Response({'error': 'Missing description or question'}, status=400)
    
    # models = genai.list_models()
    # for model in models:
    #     print(model.name)
    
    try:
        model = genai.GenerativeModel('gemini-1.5-flash')

        prompt = f"Podcast Description: {description}\n\nQuestion: {question}"
        response = model.generate_content(prompt)

        return Response({'answer': response.text})

    except Exception as e:
        return Response({'error': str(e)}, status=500)