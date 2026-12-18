from django.contrib import admin

from .models import CompetitionTeam


@admin.register(CompetitionTeam)
class CompetitionTeamAdmin(admin.ModelAdmin):
    list_display = ("name", "focus", "recruitment_club", "is_recruiting", "is_active", "display_order")
    list_filter = ("is_active", "is_recruiting")
    list_editable = ("display_order", "is_recruiting", "is_active")
    search_fields = ("name", "focus", "recruitment_club")
    prepopulated_fields = {"slug": ("name",)}
