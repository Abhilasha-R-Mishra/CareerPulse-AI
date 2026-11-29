from rest_framework import generics, filters
from .models import Job
from .serializers import JobSerializer


class JobListCreateAPIView(generics.ListCreateAPIView):
    """
    GET: Retrieve all jobs.
    POST: Create a new job.
    """

    queryset = Job.objects.all()
    serializer_class = JobSerializer

    filter_backends = [filters.SearchFilter]
    search_fields = [
        "title",
        "company_name",
        "location",
        "employment_type",
        "description",
    ]


class JobDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    """
    GET: Retrieve a single job.
    PUT/PATCH: Update a job.
    DELETE: Delete a job.
    """

    queryset = Job.objects.all()
    serializer_class = JobSerializer