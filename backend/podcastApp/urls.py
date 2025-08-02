from django.urls import path
from podcastApp import views

urlpatterns = [
    path('search/', views.spotify_podcast_search, name='spotify-search'),
    path('episodes/<str:show_id>/', views.spotify_podcast_episodes, name='spotify-episodes'),
    path('ask-question/', views.ask_podcast_question, name='ask_podcast_question'),
]


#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
