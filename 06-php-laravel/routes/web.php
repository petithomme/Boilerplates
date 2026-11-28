<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => response()->json(['message' => 'Hello, world!']));
Route::get('/health', fn () => response()->json(['status' => 'ok']));
