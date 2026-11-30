# Chat Template

Paths are relative to `modules/chat/` unless they say otherwise. Commands run from the application root. How templates work (stubs, states, publishing): `saucebase-template-development`. The chat itself is the `saucebase/ai-chat` module: see `saucebase-ai-chat-development`.

## Key Files

| Layer | Files |
|-------|-------|
| Plans | `database/seeders/DatabaseSeeder.php` (Free and Pro, with `ai_chat_messages` / `ai_chat_images` limits) |
| Demo | `database/seeders/DefaultChatDatabaseSeeder.php` |
| Replaced app files | `stubs/` (written by `saucebase:template-capture`): landing page, header, footer, theme, logo, `routes/web.php` (dashboard redirects to the chat), `routes/navigation.php` |

## Rules

- The landing page quotes the plans (`stubs/resources/js/vue/components/landing/content.ts`): change the seeder and the copy together.
- The template adds no routes of its own: `/chat` belongs to ai-chat.
- `ChatServiceProvider` sets `ai-chat.sessions` to `sidebar`: the chat list is the app sidebar (no "Chat" item, no second panel). ai-chat's default (`page`) is for apps where the chat is one feature among others.

## Testing

```bash
php artisan test modules/chat/tests
php artisan saucebase:template-capture --check   # stubs match the app
```
