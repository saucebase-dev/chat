<?php

namespace Modules\Chat\Tests\Feature;

use Tests\TestCase;

class FrameworksTest extends TestCase
{
    public function test_every_framework_it_supports_has_its_own_module_script(): void
    {
        // The installer refuses a stack the module's resources/js has no folder for.
        $root = dirname(__DIR__, 2);
        $frameworks = json_decode(file_get_contents("$root/composer.json"), true)['extra']['saucebase']['frameworks'];

        foreach ($frameworks as $framework) {
            $this->assertDirectoryExists("$root/resources/js/$framework");
            $this->assertDirectoryExists("$root/stubs/resources/js/$framework");
        }
    }
}
