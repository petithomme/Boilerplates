<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;

class HelloController
{
    public function __invoke(): JsonResponse
    {
        return new JsonResponse(['message' => 'Hello, world!']);
    }
}
