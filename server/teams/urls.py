from django.urls import path

from .views import CompetitionTeamListView

urlpatterns = [
    path("competition-teams/", CompetitionTeamListView.as_view(), name="competition-teams"),
]
