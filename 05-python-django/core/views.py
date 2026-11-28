from django.http import JsonResponse
from django.views.decorators.http import require_GET


@require_GET
def hello(request):
    return JsonResponse({"message": "Hello, world!"})


@require_GET
def health(request):
    return JsonResponse({"status": "ok"})
