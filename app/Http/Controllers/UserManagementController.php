<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserManagementController extends Controller
{
    public function index()
    {
        $users = User::orderBy('created_at', 'desc')->get();

        return Inertia::render('dashboard/users', [
            'users' => $users,
        ]);
    }

    public function approve(Request $request, User $user)
    {
        $user->update(['is_approved' => true]);

        if ($request->wantsJson()) {
            return response()->json(['success' => true, 'message' => 'Usuario aprobado correctamente.']);
        }

        return redirect('/dashboard/users')->with('success', 'Usuario aprobado correctamente.');
    }

    public function reject(Request $request, User $user)
    {
        $user->delete();

        if ($request->wantsJson()) {
            return response()->json(['success' => true, 'message' => 'Usuario eliminado correctamente.']);
        }

        return redirect('/dashboard/users')->with('success', 'Usuario eliminado correctamente.');
    }
}
