from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework import status


class HelloAPITestCase(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_hello_endpoint(self):
        """Test the hello endpoint returns correct response"""
        response = self.client.get('/api/hello/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('message', response.data)
        self.assertEqual(response.data['message'], 'Hello from Django backend!')