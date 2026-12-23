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

    /** What the installer names an app after its folder: "chat-template" is "Chat Template". */
    protected function folderName(): string
    {
        return Str::headline(basename(base_path()));
    }

    /** The settings migration template-install copies into the app, where `migrate` runs it once. */
    protected function install(): void
    {
        (require __DIR__.'/../../stubs/database/settings/2026_12_23_000000_name_the_site_ai_chat.php')->up();
    }

    public function test_installing_turns_the_folder_name_into_the_product_name(): void
    {
        $this->siteName($this->folderName());

        $this->install();

        $this->assertSame('AI Chat', $this->siteName());
    }

    public function test_installing_keeps_a_name_the_customer_chose(): void
    {
        $this->siteName('Acme Assistant');

        $this->install();

        $this->assertSame('Acme Assistant', $this->siteName());
    }

    public function test_seeding_never_renames_a_site_named_like_its_folder(): void
    {
        $this->siteName($this->folderName());

        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertSame($this->folderName(), $this->siteName());
    }

    public function test_seeding_after_the_owner_renamed_the_site_keeps_the_name(): void
    {
        $this->siteName($this->folderName());
        $this->install();
        $this->siteName('Acme Assistant');

        $this->seed(DatabaseSeeder::class);
        $this->seed(DatabaseSeeder::class);

        $this->assertSame('Acme Assistant', $this->siteName());
    }
}
