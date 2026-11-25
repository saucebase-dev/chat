<?php

namespace Modules\Chat\Filament;

use Filament\Contracts\Plugin;
use Filament\Panel;
use Saucebase\Core\Filament\ModulePlugin;

class ChatPlugin implements Plugin
{
    use ModulePlugin;

    public function getModuleName(): string
    {
        return 'Chat';
    }

    public function getId(): string
    {
        return 'chat';
    }

    public function boot(Panel $panel): void
    {
        //
    }
}
