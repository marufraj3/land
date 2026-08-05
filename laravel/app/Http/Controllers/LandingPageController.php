<?php

namespace App\Http\Controllers;

use App\Models\LandingPage;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class LandingPageController extends Controller
{
    public function show($slug = 'home')
    {
        $page = LandingPage::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        return view('storefront.index', [
            'page' => $page,
            'config' => $page->config_json,
            'sections' => $page->sections_json,
        ]);
    }

    public function trackOrder(Request $request)
    {
        $query = trim($request->query('query', ''));
        if (empty($query)) {
            return response()->json(['message' => 'মোবাইল নম্বর অথবা অর্ডার আইডি দিন'], 400);
        }

        $cleanMobile = preg_replace('/\D/', '', $query);
        if (strlen($cleanMobile) >= 11) {
            $orders = Order::where('mobile_number', 'LIKE', '%' . substr($cleanMobile, -10) . '%')
                ->orderBy('created_at', 'desc')
                ->get();
        } else {
            $orders = Order::where('id', 'LIKE', '%' . $query . '%')
                ->orWhere('mobile_number', 'LIKE', '%' . $query . '%')
                ->orderBy('created_at', 'desc')
                ->get();
        }

        return response()->json(['orders' => $orders]);
    }

    public function placeOrder(Request $request, $slug)
    {
        $page = LandingPage::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        $config = $page->config_json;

        $request->validate([
            'fullName' => 'required|string|min:2|max:100',
            'mobileNumber' => ['required', 'regex:/^01\d{9}$/'],
            'address' => 'required|string|min:8',
            'cityArea' => 'required|in:inside_dhaka,outside_dhaka',
            'colorId' => 'required|string',
            'sizeId' => 'required|string',
            'offerId' => 'required|string',
        ]);

        $offer = collect($config['specialOffers'] ?? [])->firstWhere('id', $request->offerId);
        if (!$offer) {
            return response()->json(['message' => 'সঠিক অফার নির্বাচন করুন'], 400);
        }

        $deliveryFee = $request->cityArea === 'inside_dhaka'
            ? (float) ($config['deliveryChargeInside'] ?? 0)
            : (float) ($config['deliveryChargeOutside'] ?? 0);

        $upsellAdded = $request->boolean('upsellAdded');
        $upsellPrice = $upsellAdded ? (float) ($request->input('upsellPrice') ?: 290) : 0;
        $totalAmount = ((float) $offer['price']) + $deliveryFee + $upsellPrice;

        $orderId = 'ORD-' . date('Ymd') . '-' . strtoupper(Str::random(6));

        $order = Order::create([
            'id' => $orderId,
            'page_id' => $page->id,
            'full_name' => trim($request->fullName),
            'mobile_number' => $request->mobileNumber,
            'address' => trim($request->address),
            'city_area' => $request->cityArea,
            'selected_color' => $request->colorId,
            'selected_size' => $request->sizeId,
            'selected_offer_id' => $request->offerId,
            'quantity' => (int) $offer['quantity'],
            'product_price' => (float) $offer['price'],
            'upsell_added' => $upsellAdded,
            'upsell_price' => $upsellPrice,
            'delivery_fee' => $deliveryFee,
            'total_amount' => $totalAmount,
            'status' => 'Pending',
        ]);

        return response()->json(['order' => $order], 201);
    }
}
