<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_screen_can_be_rendered()
    {
        $response = $this->get('/register');

        $response->assertOk();
    }

    public function test_new_users_can_register_and_redirect_to_success_page()
    {
        $response = $this->post('/register', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        // Should redirect to registration-success
        $response->assertRedirect('/registration-success');

        // User should be created but NOT approved
        $this->assertDatabaseHas('users', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'is_approved' => false,
        ]);

        // User should NOT be logged in (they need approval first)
        $this->assertGuest();
    }

    public function test_registered_user_is_not_approved_by_default()
    {
        $this->post('/register', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $user = User::where('email', 'test@example.com')->first();

        // is_approved should be 0 (false) or null
        $this->assertTrue($user->is_approved === false || $user->is_approved === 0 || $user->is_approved === null);
        $this->assertEquals('user', $user->role);
    }

    public function test_registration_success_page_loads()
    {
        $response = $this->get('/registration-success');

        // Just verify the page loads with status 200
        $response->assertOk();
        // Verify it has the registration-success script loaded
        $response->assertSee('registration-success');
    }
}
