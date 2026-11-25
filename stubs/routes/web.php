<?php

use App\Http\Controllers\IndexController;
use Illuminate\Support\Facades\Route;

Route::get('/', [IndexController::class, 'index'])->name('index');

Route::get('/privacy', [IndexController::class, 'privacy'])->name('privacy');
Route::get('/terms', [IndexController::class, 'terms'])->name('terms');

// The chat is the app: signed-in users land there. The name stays: login and other modules link to it.
Route::get('/dashboard', fn () => redirect()->route('ai-chat.index'))
    ->middleware(['auth', 'verified'])
    ->name('dashboard');
