<?php

use App\Models\User;
use Illuminate\Support\Facades\Gate;

test('viewHorizon and viewPulse gates deny guests and non-ops users', function () {
    config()->set('canvascue.ops.alert_email', 'ops@example.com');

    $regular = User::factory()->create(['email' => 'member@example.com']);
    $ops = User::factory()->create(['email' => 'OPS@example.com']);

    expect(Gate::forUser(null)->allows('viewHorizon'))->toBeFalse()
        ->and(Gate::forUser(null)->allows('viewPulse'))->toBeFalse()
        ->and(Gate::forUser($regular)->allows('viewHorizon'))->toBeFalse()
        ->and(Gate::forUser($regular)->allows('viewPulse'))->toBeFalse()
        ->and(Gate::forUser($ops)->allows('viewHorizon'))->toBeTrue()
        ->and(Gate::forUser($ops)->allows('viewPulse'))->toBeTrue();
});

test('viewHorizon and viewPulse gates deny everyone when OPS_ALERT_EMAIL is unset', function () {
    config()->set('canvascue.ops.alert_email', null);

    $user = User::factory()->create(['email' => 'ops@example.com']);

    expect(Gate::forUser($user)->allows('viewHorizon'))->toBeFalse()
        ->and(Gate::forUser($user)->allows('viewPulse'))->toBeFalse();
});
