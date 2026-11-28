<?php

namespace App\Controller;

use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class HelloController
{
    #[Route('/', methods: ['GET'])]
    public function hello(): JsonResponse
    {
        return new JsonResponse(['message' => 'Hello, world!']);
    }

    #[Route('/health', methods: ['GET'])]
    public function health(): JsonResponse
    {
        return new JsonResponse(['status' => 'ok']);
    }
}
