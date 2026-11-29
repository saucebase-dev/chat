<?php

namespace Modules\Chat\Providers;

use Saucebase\Core\Providers\ModuleServiceProvider;

class ChatServiceProvider extends ModuleServiceProvider
{
    protected array $providers = [
        // YourServiceProvider::class,
    ];

    public function boot(): void
    {
        parent::boot();

        // A chat-first app: the chat list is the app sidebar (no "Chat" item, no second panel).
        config(['ai-chat.sessions' => 'sidebar']);
    }
}
