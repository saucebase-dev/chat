<?php

use Illuminate\Support\Str;
use Spatie\LaravelSettings\Migrations\SettingsMigration;

/**
 * Names the site after the product, once, when the template is installed: this stub is
 * copied into the app, and `migrate` never runs it again.
 *
 * The installer names an app after its folder ("chat-template" becomes "Chat Template")
 * unless given --app-name. Only that default gives way.
 *
 * ponytail: a name chosen at install that equals the folder's still gives way; telling
 * them apart needs the installer to record that --app-name was given.
 */
return new class extends SettingsMigration
{
    public function up(): void
    {
        $this->migrator->update('general.site_name', fn (string $name): string => $name === Str::headline(basename(base_path())) ? 'AI Chat' : $name);
    }
};
