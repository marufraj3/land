<?php

namespace App\Http\Controllers;

use App\Models\LandingPage;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminController extends Controller
{
    public function dashboard()
    {
        $pages = LandingPage::orderBy('updated_at', 'desc')->get();
        $orders = Order::orderBy('created_at', 'desc')->get();

        $totalRevenue = $orders->sum('total_amount');
        $pendingCount = $orders->where('status', 'Pending')->count();
        $confirmedCount = $orders->whereIn('status', ['Confirmed', 'Shipped'])->count();

        return view('admin.dashboard', compact('pages', 'orders', 'totalRevenue', 'pendingCount', 'confirmedCount'));
    }

    public function updateOrderStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:Pending,Confirmed,Shipped,Cancelled',
        ]);

        $order = Order::findOrFail($id);
        $order->update(['status' => $request->status]);

        return response()->json(['order' => $order]);
    }

    public function uploadImage(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,webp,gif|max:5120',
        ]);

        $path = $request->file('image')->store('uploads', 'public');
        $url = Storage::url($path);

        return response()->json(['url' => $url], 201);
    }

    public function exportCsv(Request $request)
    {
        $pageId = $request->query('pageId');
        $query = Order::orderBy('created_at', 'desc');
        if ($pageId) {
            $query->where('page_id', $pageId);
        }
        $orders = $query->get();

        $headers = [
            'Content-type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename=orders-export.csv',
            'Pragma' => 'no-cache',
            'Cache-Control' => 'must-revalidate, post-check=0, pre-check=0',
            'Expires' => '0',
        ];

        $callback = function () use ($orders) {
            $file = fopen('php://output', 'w');
            fputcsv($file, [
                'Order ID', 'Date', 'Customer Name', 'Mobile Number',
                'Address', 'Color', 'Size', 'Amount', 'Upsell Added',
                'Upsell Price', 'Status'
            ]);

            foreach ($orders as $order) {
                fputcsv($file, [
                    $order->id,
                    $order->created_at->format('Y-m-d H:i:s'),
                    $order->full_name,
                    $order->mobile_number,
                    $order->address,
                    $order->selected_color,
                    $order->selected_size,
                    $order->total_amount,
                    $order->upsell_added ? 'Yes' : 'No',
                    $order->upsell_price,
                    $order->status,
                ]);
            }
            fclose($file);
        };

        return new StreamedResponse($callback, 200, $headers);
    }
}
