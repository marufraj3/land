<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = [
        'id',
        'page_id',
        'full_name',
        'mobile_number',
        'address',
        'city_area',
        'selected_color',
        'selected_size',
        'selected_offer_id',
        'quantity',
        'product_price',
        'upsell_added',
        'upsell_price',
        'delivery_fee',
        'total_amount',
        'status',
    ];

    public $incrementing = false;
    protected $keyType = 'string';

    protected $casts = [
        'upsell_added' => 'boolean',
        'quantity' => 'integer',
        'product_price' => 'float',
        'upsell_price' => 'float',
        'delivery_fee' => 'float',
        'total_amount' => 'float',
    ];

    public function page()
    {
        return $this->belongsTo(LandingPage::class, 'page_id');
    }
}
