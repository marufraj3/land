<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LandingPage extends Model
{
    protected $fillable = [
        'id',
        'name',
        'slug',
        'status',
        'config_json',
        'sections_json',
    ];

    public $incrementing = false;
    protected $keyType = 'string';

    protected $casts = [
        'config_json' => 'array',
        'sections_json' => 'array',
    ];

    public function orders()
    {
        return $this->hasMany(Order::class, 'page_id');
    }
}
