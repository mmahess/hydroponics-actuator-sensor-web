<?php

namespace App\Http\Controllers;

use App\Models\SensorData;
use App\Http\Requests\StoreSensorDataRequest;
use App\Http\Requests\UpdateSensorDataRequest;

use Illuminate\Http\Request;
use Inertia\Inertia;

class SensorDataController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = SensorData::query();

        // Fitur pencarian sederhana berdasarkan nilai sensor
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where('pH', 'like', "%{$search}%")
                  ->orWhere('TDS', 'like', "%{$search}%")
                  ->orWhere('water_level', 'like', "%{$search}%")
                  ->orWhere('DHT_temp', 'like', "%{$search}%")
                  ->orWhere('DHT_humidity', 'like', "%{$search}%")
                  ->orWhere('water_temp', 'like', "%{$search}%");
        }

        // Urutkan dari data terbaru dan beri pagination (10 data per halaman)
        $sensorDatas = $query->orderBy('created_at', 'desc')
                             ->paginate(10)
                             ->withQueryString();

        return Inertia::render('SensorData/Index', [
            'sensorDatas' => $sensorDatas,
            'filters' => $request->only(['search']),
            'flash' => [
                'success' => session('success'),
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('SensorData/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreSensorDataRequest $request)
    {
        SensorData::create($request->validated());

        return redirect()->route('sensor-data.index')
                         ->with('success', 'Data sensor berhasil ditambahkan secara aman.');
    }

    /**
     * Display the specified resource.
     */
    public function show(SensorData $sensorData)
    {
        return redirect()->route('sensor-data.index');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(SensorData $sensorData)
    {
        return Inertia::render('SensorData/Edit', [
            'sensorData' => $sensorData,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateSensorDataRequest $request, SensorData $sensorData)
    {
        $sensorData->update($request->validated());

        return redirect()->route('sensor-data.index')
                         ->with('success', 'Data sensor berhasil diperbarui secara aman.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(SensorData $sensorData)
    {
        $sensorData->delete();

        return redirect()->route('sensor-data.index')
                         ->with('success', 'Data sensor berhasil dihapus dari database.');
    }
}
