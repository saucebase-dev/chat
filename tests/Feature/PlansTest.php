<?php

namespace Modules\Chat\Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Modules\Billing\Enums\PlanKind;
use Modules\Billing\Models\Product;
use Modules\Chat\Database\Seeders\DatabaseSeeder;
use Tests\TestCase;

class PlansTest extends TestCase
{
    use RefreshDatabase;

    public function test_every_install_gets_free_and_pro_with_ai_limits(): void
    {
        $this->seed(DatabaseSeeder::class);

        $free = Product::where('kind', PlanKind::Free)->sole();
        $pro = Product::where('slug', 'chat-pro')->sole();

        $this->assertSame(['ai_chat_messages' => 50, 'ai_chat_images' => 5], $free->entitlements['limits']);
        $this->assertSame(['ai_chat_messages' => 2000, 'ai_chat_images' => 100], $pro->entitlements['limits']);
        $this->assertEqualsCanonicalizing([['month', 1200], ['year', 12000]], $pro->prices->map(fn ($price) => [$price->interval, $price->amount])->all());
        $this->assertTrue($pro->is_highlighted);
    }

    public function test_seeding_twice_does_not_duplicate(): void
    {
        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertSame(2, Product::count());
        $this->assertSame(3, Product::query()->withCount('prices')->get()->sum('prices_count'));
    }

    public function test_another_free_plan_keeps_its_copy_and_gains_the_ai_limits(): void
    {
        // Billing allows one free plan; a showcase state may have made its own.
        $theirs = Product::factory()->free()->create(['slug' => 'showcase-free', 'name' => 'Starter', 'entitlements' => ['limits' => ['seats' => 1]]]);

        $this->seed(DatabaseSeeder::class);

        $theirs->refresh();
        $this->assertSame('Starter', $theirs->name);
        $this->assertSame(['seats' => 1, 'ai_chat_messages' => 50, 'ai_chat_images' => 5], $theirs->entitlements['limits']);
        $this->assertSame(1, Product::where('kind', PlanKind::Free)->count());
    }
}
