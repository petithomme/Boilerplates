import unittest

from main import hello


class GreetingTest(unittest.IsolatedAsyncioTestCase):
    async def test_hello_returns_greeting(self):
        self.assertEqual(await hello(), {"message": "Hello, world!"})
