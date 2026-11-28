import json

from django.test import RequestFactory, SimpleTestCase

from .views import hello


class GreetingTest(SimpleTestCase):
    def test_hello_returns_json_greeting(self):
        response = hello(RequestFactory().get("/"))

        self.assertEqual(response.status_code, 200)
        self.assertEqual(json.loads(response.content), {"message": "Hello, world!"})
