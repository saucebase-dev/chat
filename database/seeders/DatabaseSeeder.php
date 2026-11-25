<?php

namespace Modules\Chat\Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use Modules\Billing\Enums\BillingScheme;
use Modules\Billing\Enums\Currency;
use Modules\Billing\Enums\PlanKind;
use Modules\Billing\Models\Product;
use Saucebase\Core\Settings\GeneralSettings;

/**
 * What every install needs, demo or not: the product's plans. Their limits
 * are ai-chat's (`ai_chat_messages`, `ai_chat_images`); the landing page
 * quotes them, so change both together.
 */
class DatabaseSeeder extends Seeder
{
    public const array PLANS = [
        ['slug' => 'chat-free', 'name' => 'Free', 'kind' => PlanKind::Free, 'messages' => 50, 'images' => 5, 'prices' => [['interval' => 'month', 'amount' => 0]],
            'description' => 'Try the assistant on your own questions.', 'features' => ['50 messages a month', '5 images a month', 'Web search', 'Answers about your account', 'Chat history']],
        ['slug' => 'chat-pro', 'name' => 'Pro', 'kind' => PlanKind::Subscription, 'messages' => 2000, 'images' => 100, 'prices' => [['interval' => 'month', 'amount' => 1200], ['interval' => 'year', 'amount' => 12000]],
            'description' => 'For people who work with it every day.', 'features' => ['2,000 messages a month', '100 images a month', 'Web search', 'Answers about your account', 'Chat history', 'Every model your admin offers', 'Email support']],
    ];

    /** The product's name, while the app still has the installer's default. */
    public const string NAME = 'AI Chat';

    public function run(): void
    {
        $this->name();
        $this->plans();
    }

    /**
     * The installer names an app after its folder ("chat-template" becomes "Chat Template")
     * unless given --app-name. Only that default gives way to the product's name, so a name
     * the customer chose is never replaced.
     *
     * ponytail: guesses the default from the folder; an installer hook that pre-fills the
     * app name from the template would make this exact.
     */
    private function name(): void
    {
        $settings = app(GeneralSettings::class);

        if ($settings->site_name === Str::headline(basename(base_path()))) {
            $settings->site_name = self::NAME;
            $settings->save();
        }
    }

    private function plans(): void
    {
        foreach (self::PLANS as $order => $plan) {
            $limits = ['ai_chat_messages' => $plan['messages'], 'ai_chat_images' => $plan['images']];

            // Billing allows one free plan. Another state's (the showcase's) keeps its name and
            // copy, and gains the chat allowance.
            $free = $plan['kind'] === PlanKind::Free ? Product::where('kind', PlanKind::Free)->where('slug', '!=', $plan['slug'])->first() : null;

            if ($free !== null) {
                $entitlements = $free->entitlements ?? [];
                $entitlements['limits'] = ($entitlements['limits'] ?? []) + $limits;
                $free->update(['entitlements' => $entitlements]);

                continue;
            }

            $product = Product::updateOrCreate(['slug' => $plan['slug']], [
                'sku' => $plan['slug'],
                'name' => $plan['name'],
                'description' => $plan['description'],
                'features' => $plan['features'],
                'kind' => $plan['kind'],
                'entitlements' => ['limits' => $limits],
                'display_order' => $order + 1,
                'is_visible' => true,
                'is_highlighted' => $plan['slug'] === 'chat-pro',
                'is_active' => true,
            ]);

            foreach ($plan['prices'] as $price) {
                $product->prices()->updateOrCreate($price, [
                    'currency' => Currency::default(),
                    'billing_scheme' => BillingScheme::FlatRate,
                    'interval_count' => 1,
                    'is_active' => true,
                ]);
            }
        }
    }
}
