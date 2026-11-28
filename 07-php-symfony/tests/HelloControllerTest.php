<?php

use App\Controller\HelloController;
use PHPUnit\Framework\TestCase;

final class HelloControllerTest extends TestCase
{
    public function testGreeting(): void
    {
        $response = (new HelloController())->hello();

        self::assertSame(200, $response->getStatusCode());
        self::assertSame(['message' => 'Hello, world!'], json_decode($response->getContent(), true));
    }
}
