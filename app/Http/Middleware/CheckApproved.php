<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class CheckApproved
{
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->user() && ! $request->user()->is_approved) {
            Auth::logout();

            return redirect()->route('login')->with('error', 'Tu cuenta está pendiente de aprobación por gerencia.');
        }

        return $next($request);
    }
}
