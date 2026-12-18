from rest_framework import generics, permissions

from .models import CompetitionTeam
from .serializers import CompetitionTeamSerializer


class CompetitionTeamListView(generics.ListAPIView):
    """Public, read-only list of active competition teams."""

    permission_classes = [permissions.AllowAny]
    serializer_class = CompetitionTeamSerializer
    pagination_class = None
    queryset = CompetitionTeam.objects.filter(is_active=True)
