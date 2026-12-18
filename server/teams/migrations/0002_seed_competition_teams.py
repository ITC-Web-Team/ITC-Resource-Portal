from django.db import migrations

TEAMS = [
    {
        "name": "IITB Quant Team",
        "slug": "iitb-quant-team",
        "focus": "Quantitative Finance & Trading Competitions",
        "recruitment_club": "Quant Club",
    },
    {
        "name": "IITB AI-ML Team",
        "slug": "iitb-ai-ml-team",
        "focus": "AI/ML Competitions & Hackathons",
        "recruitment_club": "Web and Coding Club",
    },
    {
        "name": "IITB Breachers",
        "slug": "iitb-breachers",
        "focus": "Cybersecurity Capture-the-Flag Competitions",
        "recruitment_club": "Cybersecurity Club (CSEC)",
    },
    {
        "name": "Team Endeavour",
        "slug": "team-endeavour",
        "focus": "National & International Robowars Competitions",
        "recruitment_club": "Tinkerers' Laboratory",
    },
]


def seed(apps, schema_editor):
    CompetitionTeam = apps.get_model("teams", "CompetitionTeam")
    for order, data in enumerate(TEAMS):
        CompetitionTeam.objects.get_or_create(
            slug=data["slug"], defaults={**data, "display_order": order}
        )


def unseed(apps, schema_editor):
    apps.get_model("teams", "CompetitionTeam").objects.filter(
        slug__in=[t["slug"] for t in TEAMS]
    ).delete()


class Migration(migrations.Migration):
    dependencies = [("teams", "0001_initial")]
    operations = [migrations.RunPython(seed, unseed)]
