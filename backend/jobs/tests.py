from rest_framework import status
from rest_framework.test import APITestCase

from .models import Job


class JobAPITestCase(APITestCase):

    def setUp(self):
        self.job = Job.objects.create(
            title="Python Backend Developer",
            company_name="ABC Technologies",
            location="Remote",
            employment_type="Full-time",
            description="Django and REST API development.",
            source_name="Test Source",
            source_url="https://example.com/jobs/test-python-backend",
        )

        self.list_url = "/api/jobs/"
        self.detail_url = f"/api/jobs/{self.job.id}/"

    def test_get_jobs(self):
        response = self.client.get(self.list_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_search_jobs(self):
        response = self.client.get(
            self.list_url,
            {"search": "Python"}
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_create_job(self):
        data = {
            "title": "Django Developer",
            "company_name": "Test Company",
            "location": "Ahmedabad",
            "employment_type": "Full-time",
            "description": "Django REST Framework developer.",
            "source_name": "Test Source",
            "source_url": "https://example.com/jobs/django-developer",
        }

        response = self.client.post(self.list_url, data, format="json")

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Job.objects.count(), 2)

    def test_get_job_details(self):
        response = self.client.get(self.detail_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["title"], "Python Backend Developer")

    def test_update_job(self):
        data = {"location": "Ahmedabad / Remote"}

        response = self.client.patch(
            self.detail_url,
            data,
            format="json"
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.job.refresh_from_db()
        self.assertEqual(self.job.location, "Ahmedabad / Remote")

    def test_delete_job(self):
        response = self.client.delete(self.detail_url)

        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(Job.objects.filter(id=self.job.id).exists())