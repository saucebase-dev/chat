<?php

namespace Modules\Chat\Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class NavigationTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_sidebar_links_to_github_but_not_the_docs(): void
    {
        $this->withoutVite();

        $response = $this->actingAs(User::factory()->create())->get(route('ai-chat.index'));

        $slugs = collect($response->viewData('page')['props']['navigation']['secondary'] ?? [])->pluck('slug');
        $this->assertContains('github', $slugs);
        $this->assertNotContains('documentation', $slugs);
    }
}
