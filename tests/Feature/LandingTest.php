<?php

namespace Modules\Chat\Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LandingTest extends TestCase
{
    use RefreshDatabase;

    public function test_signed_in_users_land_on_the_chat(): void
    {
        // Login redirects to `dashboard`, and other modules link to it by name, so the name stays.
        $this->actingAs(User::factory()->create())
            ->get(route('dashboard'))
            ->assertRedirect(route('ai-chat.index'));
    }

    public function test_guests_still_go_to_login(): void
    {
        $this->get(route('dashboard'))->assertRedirect(route('login'));
    }
}
