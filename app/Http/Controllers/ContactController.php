<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContactController extends Controller
{
    public function countUnread()
    {
        $count = Contact::where('read', false)->count();

        return response()->json(['count' => $count]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'company' => 'nullable|string|max:255',
            'service' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        Contact::create($validated);

        return redirect()->back()->with('success', 'Mensaje enviado correctamente.');
    }

    public function index()
    {
        $contacts = Contact::orderBy('created_at', 'desc')->get();

        return Inertia::render('dashboard/contacts', [
            'contacts' => $contacts,
        ]);
    }

    public function markAsRead(Contact $contact)
    {
        $contact->update(['read' => true]);

        return redirect()->back();
    }

    public function destroy(Contact $contact)
    {
        $contact->delete();

        return redirect()->back();
    }
}
