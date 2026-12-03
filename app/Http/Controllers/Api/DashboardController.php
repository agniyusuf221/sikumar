<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index()
    {
        // 1. Total user: dihitung dari model User (integer)
        $totalUser = User::count();

        // 2-4. Data bebas (dummy) bertipe integer
        $totalRuangan   = 12;
        $totalBooking   = 48;
        $ruanganTersedia = 7;

        return response()->json([
            'totalUser'       => $totalUser,
            'totalRuangan'    => $totalRuangan,
            'totalBooking'    => $totalBooking,
            'ruanganTersedia' => $ruanganTersedia,
        ]);
    }
}