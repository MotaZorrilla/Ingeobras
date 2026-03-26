<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class RegistrationSuccessController extends Controller
{
    public function index()
    {
        return Inertia::render('auth/registration-success');
    }
}
