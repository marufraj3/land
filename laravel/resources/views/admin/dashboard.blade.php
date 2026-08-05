<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Laravel 11 - Admin Dashboard (Landing Builder)</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-stone-100 text-stone-900 min-h-screen font-sans">
    <div class="max-w-7xl mx-auto p-6 space-y-6">
        <header class="flex items-center justify-between bg-white p-6 rounded-2xl shadow-sm">
            <div>
                <h1 class="text-2xl font-black text-rose-900">Laravel 11 Landing Builder Admin</h1>
                <p class="text-xs text-stone-500">COD E-commerce Order & Storefront Management</p>
            </div>
            <a href="/admin/export-orders" class="bg-rose-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow">
                Export CSV (All Orders)
            </a>
        </header>

        <!-- Stats Cards -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-white p-5 rounded-2xl shadow-sm border">
                <span class="text-xs font-bold text-stone-400 uppercase">মোট অর্ডার</span>
                <p class="text-3xl font-black text-stone-800 mt-1">{{ $orders->count() }}</p>
            </div>
            <div class="bg-white p-5 rounded-2xl shadow-sm border">
                <span class="text-xs font-bold text-stone-400 uppercase">মোট সেলস (COD)</span>
                <p class="text-3xl font-black text-rose-700 mt-1">৳{{ number_format($totalRevenue, 0) }}</p>
            </div>
            <div class="bg-white p-5 rounded-2xl shadow-sm border">
                <span class="text-xs font-bold text-stone-400 uppercase">Pending অর্ডার</span>
                <p class="text-3xl font-black text-amber-600 mt-1">{{ $pendingCount }}</p>
            </div>
            <div class="bg-white p-5 rounded-2xl shadow-sm border">
                <span class="text-xs font-bold text-stone-400 uppercase">Confirmed / Shipped</span>
                <p class="text-3xl font-black text-emerald-600 mt-1">{{ $confirmedCount }}</p>
            </div>
        </div>

        <!-- Orders Table -->
        <section class="bg-white rounded-2xl shadow-sm overflow-hidden border">
            <div class="p-5 border-b">
                <h2 class="font-black text-lg">সাম্প্রতিক অর্ডারসমূহ (Live Orders)</h2>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full text-sm">
                    <thead class="bg-stone-100">
                        <tr>
                            <th class="p-4 text-left">Order ID</th>
                            <th class="p-4 text-left">Customer Info</th>
                            <th class="p-4 text-left">Color / Size</th>
                            <th class="p-4 text-left">Total Amount</th>
                            <th class="p-4 text-left">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        @forelse($orders as $order)
                        <tr class="border-t hover:bg-stone-50">
                            <td class="p-4">
                                <b class="text-rose-900">#{{ $order->id }}</b><br>
                                <small class="text-stone-400">{{ $order->created_at->format('Y-m-d H:i') }}</small>
                            </td>
                            <td class="p-4">
                                <b>{{ $order->full_name }}</b><br>
                                <span>{{ $order->mobile_number }}</span><br>
                                <small class="text-stone-500">{{ $order->address }}</small>
                            </td>
                            <td class="p-4">
                                {{ $order->selected_color }} / <b>{{ $order->selected_size }}</b>
                            </td>
                            <td class="p-4">
                                <span class="text-base font-extrabold text-rose-900">৳{{ number_format($order->total_amount, 0) }}</span>
                                @if($order->upsell_added)
                                <span class="block text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full mt-1 w-fit">+অ্যাড-অন (৳{{ $order->upsell_price }})</span>
                                @endif
                            </td>
                            <td class="p-4">
                                <select onchange="updateStatus('{{ $order->id }}', this.value)" class="border p-2 rounded-lg font-semibold">
                                    @foreach(['Pending', 'Confirmed', 'Shipped', 'Cancelled'] as $st)
                                    <option value="{{ $st }}" {{ $order->status === $st ? 'selected' : '' }}>{{ $st }}</option>
                                    @endforeach
                                </select>
                            </td>
                        </tr>
                        @empty
                        <tr>
                            <td colspan="5" class="p-8 text-center text-stone-400">কোনো অর্ডার পাওয়া যায়নি</td>
                        </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </section>
    </div>

    <script>
        async function updateStatus(id, status) {
            const res = await fetch('/admin/orders/' + id, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            if (res.ok) {
                alert('অর্ডার স্ট্যাটাস আপডেট হয়েছে: ' + status);
            } else {
                alert('স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে');
            }
        }
    </script>
</body>
</html>
