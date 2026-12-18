from django.db import models


class CompetitionTeam(models.Model):
    """A year-round ITC competition squad (e.g. IITB Quant Team).

    These are separate from the project-based Tech Teams: they compete on
    national / international circuits and are backed by ITC with resources,
    registration and travel funding. Each one recruits through the club
    closest to its field.
    """

    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=140, unique=True)
    focus = models.CharField(
        max_length=200,
        help_text="One-line area of competition, e.g. 'AI/ML Competitions & Hackathons'.",
    )
    description = models.TextField(blank=True)
    recruitment_club = models.CharField(
        max_length=120,
        help_text="Club that runs recruitment for this team, e.g. 'Quant Club'.",
    )
    logo_url = models.CharField(
        max_length=500,
        blank=True,
        help_text="Absolute URL or a path served by the frontend (e.g. /teams/quant.png).",
    )
    is_recruiting = models.BooleanField(default=False)
    application_url = models.URLField(blank=True)
    contact_email = models.EmailField(blank=True)
    display_order = models.PositiveSmallIntegerField(default=0)
    is_active = models.BooleanField(
        default=True,
        help_text="Inactive teams are hidden from the public site.",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["display_order", "name"]

    def __str__(self):
        return self.name
