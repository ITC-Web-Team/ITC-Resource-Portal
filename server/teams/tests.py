from django.test import TestCase

from .models import CompetitionTeam


class CompetitionTeamApiTests(TestCase):
    def test_seeded_teams_are_listed_publicly(self):
        res = self.client.get("/api/competition-teams/")
        self.assertEqual(res.status_code, 200)
        names = [t["name"] for t in res.json()]
        self.assertEqual(
            names,
            ["IITB Quant Team", "IITB AI-ML Team", "IITB Breachers", "Team Endeavour"],
        )

    def test_inactive_teams_are_hidden(self):
        CompetitionTeam.objects.filter(slug="iitb-breachers").update(is_active=False)
        names = [t["name"] for t in self.client.get("/api/competition-teams/").json()]
        self.assertNotIn("IITB Breachers", names)
