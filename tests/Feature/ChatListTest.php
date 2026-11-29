<?php

namespace Modules\Chat\Tests\Feature;

use Tests\TestCase;

class ChatListTest extends TestCase
{
    public function test_the_chat_list_leads_the_app_sidebar(): void
    {
        // A chat-first app: the list is the sidebar, with no "Chat" item and no second panel.
        $this->assertSame('sidebar', config('ai-chat.sessions'));
    }
}
