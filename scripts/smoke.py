#!/usr/bin/env python3
"""Check a running starter using only Python's standard library."""
import argparse
import json
from urllib.error import HTTPError
from urllib.request import Request, urlopen


def check(base_url, path, expected_status=200, expected_json=None, body=None):
    headers = {"Accept": "application/json"}
    data = None
    if body is not None:
        headers = {
            "Accept": "application/graphql-response+json",
            "Content-Type": "application/json",
        }
        data = json.dumps(body).encode()
    request = Request(base_url.rstrip("/") + path, data=data, headers=headers)
    try:
        response = urlopen(request, timeout=10)
    except HTTPError as error:
        response = error
    with response:
        status = response.status
        payload = response.read()
    if status != expected_status:
        raise AssertionError(f"{path}: expected {expected_status}, got {status}: {payload[:500]!r}")
    if expected_json is not None and json.loads(payload) != expected_json:
        raise AssertionError(f"{path}: unexpected JSON: {payload!r}")
    print(f"PASS {request.get_method()} {path} ({status})")
    return payload


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("url", help="For example http://localhost:3000")
    parser.add_argument("--graphql", action="store_true")
    parser.add_argument("--fastapi", action="store_true")
    args = parser.parse_args()
    check(args.url, "/", expected_json={"message": "Hello, world!"})
    check(args.url, "/health", expected_json={"status": "ok"})
    check(args.url, "/does-not-exist", expected_status=404)
    if args.graphql:
        check(args.url, "/graphql", body={"query": "{ hello }"},
              expected_json={"data": {"hello": "Hello, world!"}})
        check(args.url, "/graphql", body={
            "query": "query Greeting($name: String) { hello(name: $name) }",
            "variables": {"name": "Alice"},
        }, expected_json={"data": {"hello": "Hello, Alice!"}})
        result = check(args.url, "/graphql", expected_status=400,
                       body={"query": "{ nonexistentField }"})
        if not json.loads(result).get("errors"):
            raise AssertionError("Invalid GraphQL field must produce errors")
    if args.fastapi:
        check(args.url, "/docs")
        schema = json.loads(check(args.url, "/openapi.json"))
        if not {"/", "/health"}.issubset(schema.get("paths", {})):
            raise AssertionError("OpenAPI schema is missing the example routes")


if __name__ == "__main__":
    main()
