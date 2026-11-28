<?php

use App\Http\Controllers\HelloController;
use PHPUnit\Framework\TestCase;

final class HelloControllerTest extends TestCase
{
    public function testGreeting(): void
    {
        $response = (new HelloController())();

        self::assertSame(200, $response->getStatusCode());
        self::assertSame(['message' => 'Hello, world!'], $response->getData(true));
    }
}
