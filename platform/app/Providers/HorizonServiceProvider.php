<?php

namespace App\Providers;

use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Laravel\Horizon\Horizon;
use Laravel\Horizon\HorizonApplicationServiceProvider;

class HorizonServiceProvider extends HorizonApplicationServiceProvider
{
    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        parent::boot();

        $alertEmail = config('canvascue.ops.alert_email');
        if (is_string($alertEmail) && $alertEmail !== '') {
            Horizon::routeMailNotificationsTo($alertEmail);
        }
    }

    /**
     * Register the Horizon gate.
     *
     * This gate determines who can access Horizon in non-local environments.
     */
    protected function gate(): void
    {
        Gate::define('viewHorizon', function (?User $user = null): bool {
            $opsEmail = config('canvascue.ops.alert_email');

            if (! $user || ! is_string($opsEmail) || trim($opsEmail) === '') {
                return false;
            }

            return strcasecmp($user->email, trim($opsEmail)) === 0;
        });
    }
}
