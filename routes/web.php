<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\ProductController;

Route::inertia('/', 'welcome')->name('home');

Route::resource('homes', HomeController::class);
Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::resource('products', ProductController::class);
    Route::resource('users', UserController::class);
});

require __DIR__.'/settings.php';