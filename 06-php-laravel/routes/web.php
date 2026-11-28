<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HelloController;

Route::get('/', HelloController::class);
Route::get('/health', fn () => response()->json(['status' => 'ok']));
