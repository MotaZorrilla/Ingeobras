<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\RegistrationSuccessController;
use App\Http\Controllers\UserManagementController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

// Contact Form Submission
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');

// Registration Success Page
Route::get('/registration-success', [RegistrationSuccessController::class, 'index'])->name('registration.success');

// Portal - redirect to dashboard or login
Route::get('/portal', function () {
    if (auth()->check()) {
        return redirect()->intended('/dashboard');
    }

    return redirect()->intended('/login');
})->name('portal');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $contactsCount = \App\Models\Contact::where('read', false)->count();
        $usersCount = \App\Models\User::where('is_approved', false)->count();

        return Inertia::render('dashboard', [
            'contactsCount' => $contactsCount,
            'usersCount' => $usersCount,
        ]);
    })->name('dashboard')->middleware('approved');

    // Count endpoints (for badges)
    Route::get('/api/dashboard/counts', function () {
        $contactsCount = \App\Models\Contact::where('read', false)->count();
        $usersCount = \App\Models\User::where('is_approved', false)->count();

        return response()->json([
            'contacts' => $contactsCount,
            'users' => $usersCount,
        ]);
    })->middleware('approved');

    // Contact Management
    Route::get('/dashboard/contacts', [ContactController::class, 'index'])->name('contacts.index')->middleware('approved');
    Route::patch('/dashboard/contacts/{contact}/read', [ContactController::class, 'markAsRead'])->name('contacts.read')->middleware('approved');
    Route::delete('/dashboard/contacts/{contact}', [ContactController::class, 'destroy'])->name('contacts.destroy')->middleware('approved');

    // User Management (only for gerente)
    Route::middleware(['approved'])->group(function () {
        Route::get('/dashboard/users', [UserManagementController::class, 'index'])->name('users.index');
        Route::patch('/dashboard/users/{user}/approve', [UserManagementController::class, 'approve'])->name('users.approve');
        Route::delete('/dashboard/users/{user}/reject', [UserManagementController::class, 'reject'])->name('users.reject');
    });
});

require __DIR__.'/settings.php';
