<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\InstallerController;
use App\Http\Controllers\LandingPageController;
use App\Http\Controllers\AdminController;

// Web 4-Step Installer Wizard
Route::get('/install', [InstallerController::class, 'index'])->name('install.index');
Route::post('/api/install/setup', [InstallerController::class, 'setup'])->name('install.setup');

// Admin Dashboard & Management
Route::middleware(['auth'])->prefix('admin')->group(function () {
    Route::get('/', [AdminController::class, 'dashboard'])->name('admin.dashboard');
    Route::patch('/orders/{id}', [AdminController::class, 'updateOrderStatus'])->name('admin.orders.status');
    Route::post('/upload', [AdminController::class, 'uploadImage'])->name('admin.upload');
    Route::get('/export-orders', [AdminController::class, 'exportCsv'])->name('admin.orders.export');
});

// Storefront & Order Tracking
Route::get('/api/public/orders/track', [LandingPageController::class, 'trackOrder'])->name('orders.track');
Route::post('/{slug}/orders', [LandingPageController::class, 'placeOrder'])->name('orders.place');
Route::get('/', [LandingPageController::class, 'show'])->defaults('slug', 'home')->name('home');
Route::get('/{slug}', [LandingPageController::class, 'show'])->name('landing.show');
