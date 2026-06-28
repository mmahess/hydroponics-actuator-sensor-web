<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class UserController extends Controller
{
    /**
     * Display a listing of the users.
     */
    public function index(Request $request)
    {
        $query = User::query();

        // Search by name or email
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('role', 'like', "%{$search}%");
        }

        $users = $query->orderBy('name', 'asc')
                       ->paginate(10)
                       ->withQueryString();

        return Inertia::render('Users/Index', [
            'users' => $users,
            'filters' => $request->only(['search']),
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ],
        ]);
    }

    /**
     * Show the form for editing the user role or details.
     */
    public function edit(User $user)
    {
        return Inertia::render('Users/Edit', [
            'user' => $user,
        ]);
    }

    /**
     * Update the user details.
     */
    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users')->ignore($user->id)],
            'role' => ['required', Rule::in(['admin', 'user'])],
        ]);

        // Prevent admin from removing their own admin role
        if ($user->id === auth()->id() && $validated['role'] !== 'admin') {
            return redirect()->route('users.index')
                             ->with('error', 'Anda tidak dapat menghapus peran administrator Anda sendiri.');
        }

        $user->update($validated);

        return redirect()->route('users.index')
                         ->with('success', "Pengguna {$user->name} berhasil diperbarui.");
    }

    /**
     * Remove the user.
     */
    public function destroy(User $user)
    {
        // Prevent deleting oneself
        if ($user->id === auth()->id()) {
            return redirect()->route('users.index')
                             ->with('error', 'Anda tidak dapat menghapus akun Anda sendiri.');
        }

        $userName = $user->name;
        $user->delete();

        return redirect()->route('users.index')
                         ->with('success', "Pengguna {$userName} berhasil dihapus dari sistem.");
    }
}
