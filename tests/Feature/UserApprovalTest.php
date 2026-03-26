<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserApprovalTest extends TestCase
{
    use RefreshDatabase;

    protected $manager;

    protected function setUp(): void
    {
        parent::setUp();

        $this->manager = User::factory()->create([
            'email' => 'gerente@test.com',
            'role' => 'gerente',
            'is_approved' => true,
        ]);
    }

    public function test_manager_can_view_users_list()
    {
        User::factory()->create(['email' => 'user1@test.com', 'is_approved' => false]);
        User::factory()->create(['email' => 'user2@test.com', 'is_approved' => true]);

        $response = $this->actingAs($this->manager)->get('/dashboard/users');

        $response->assertOk();
        $response->assertSee('user1@test.com');
        $response->assertSee('user2@test.com');
    }

    public function test_manager_can_approve_user()
    {
        $user = User::factory()->create([
            'email' => 'pending@test.com',
            'is_approved' => false,
        ]);

        $this->assertEquals(1, $this->manager->is_approved);
        $this->assertEquals(0, $user->is_approved);

        $url = route('users.approve', $user->id);
        $response = $this->actingAs($this->manager)->patch($url);

        $response->assertRedirect();

        $user = User::find($user->id);
        $this->assertEquals(1, $user->is_approved);
    }

    public function test_manager_can_reject_user()
    {
        $user = User::factory()->create([
            'email' => 'todelete@test.com',
            'is_approved' => false,
        ]);

        $userId = $user->id;
        $response = $this->actingAs($this->manager)->delete("/dashboard/users/{$user->id}/reject");

        $response->assertRedirect();
        $this->assertDatabaseMissing('users', ['id' => $userId]);
    }

    public function test_approved_user_can_login()
    {
        $user = User::factory()->create([
            'email' => 'approved@test.com',
            'is_approved' => true,
        ]);

        $response = $this->actingAs($user)->get('/dashboard');
        $response->assertOk();
    }

    public function test_unapproved_user_cannot_access_dashboard()
    {
        $user = User::factory()->create([
            'email' => 'pending@test.com',
            'is_approved' => false,
        ]);

        $response = $this->actingAs($user)->get('/dashboard');
        $response->assertRedirect();
    }

    public function test_api_returns_correct_counts()
    {
        User::factory()->create(['email' => 'user1@test.com', 'is_approved' => false]);
        User::factory()->create(['email' => 'user2@test.com', 'is_approved' => false]);
        User::factory()->create(['email' => 'user3@test.com', 'is_approved' => true]);

        $response = $this->actingAs($this->manager)->getJson('/api/dashboard/counts');

        $response->assertOk();
        $response->assertJson([
            'contacts' => 0,
            'users' => 2,
        ]);
    }
}
