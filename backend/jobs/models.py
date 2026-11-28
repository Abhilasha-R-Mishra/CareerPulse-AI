from django.db import models

class Job(models.Model):
    title = models.CharField(max_length=200)
    company_name = models.CharField(max_length=200)
    location = models.CharField(max_length=200, blank=True)
    employment_type = models.CharField(max_length=80, blank=True)
    description = models.TextField(blank=True)
    source_name = models.CharField(max_length=100, blank=True)
    source_url = models.URLField(max_length=1000, unique=True)
    posted_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-posted_at", "-created_at"]

    def __str__(self):
        return f"{self.title} - {self.company_name}"
