from rest_framework import serializers

from .models import CompetitionTeam


class CompetitionTeamSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompetitionTeam
        fields = [
            "id",
            "name",
            "slug",
            "focus",
            "description",
            "recruitment_club",
            "logo_url",
            "is_recruiting",
            "application_url",
            "contact_email",
        ]
