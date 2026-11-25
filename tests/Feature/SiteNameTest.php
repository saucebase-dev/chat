<?php

namespace Modules\Chat\Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Modules\Chat\Database\Seeders\DatabaseSeeder;
use Saucebase\Core\Settings\GeneralSettings;
use Tests\TestCase;

class SiteNameTest extends TestCase
{
    use RefreshDatabase;

    protected function siteName(?string $name = null): string
    {
        $settings = app(GeneralSettings::class);

        if ($name !== null) {
            $settings->site_name = $name;
            $settings->save();
        }

        return $settings->refresh()->site_name;
    }

    public function test_the_installers_folder_name_becomes_the_product_name(): void
    {
        // `saucebase new chat-template` names the app after its folder: "Chat Template".
        $this->siteName(Str::headline(basename(base_path())));

        $this->seed(DatabaseSeeder::class);

        $this->assertSame('AI Chat', $this->siteName());
    }

    public function test_a_name_the_customer_chose_is_kept(): void
    {
        $this->siteName('Acme Assistant');

        $this->seed(DatabaseSeeder::class);

        $this->assertSame('Acme Assistant', $this->siteName());
    }
}
