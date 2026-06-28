<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateSensorDataRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user() && $this->user()->isAdmin();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'pH' => ['required', 'numeric', 'between:0,14'],
            'TDS' => ['required', 'integer', 'min:0'],
            'water_level' => ['required', 'numeric', 'between:0,100'],
            'DHT_temp' => ['required', 'numeric'],
            'DHT_humidity' => ['required', 'numeric', 'between:0,100'],
            'water_temp' => ['required', 'numeric'],
        ];
    }
}
