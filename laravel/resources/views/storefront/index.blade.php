<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $config['title'] ?? 'Luxury Bangladeshi Fashion' }}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.4/dist/confetti.browser.min.js"></script>
    @if(!empty($config['facebookPixelId']))
    <script>
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '{{ $config["facebookPixelId"] }}');
        fbq('track', 'PageView');
        fbq('track', 'ViewContent');
    </script>
    @endif
</head>
<body class="bg-stone-50 text-stone-900 font-sans pb-16">
    @if(!empty($config['showUrgencyBar']) && $config['showUrgencyBar'])
    <div class="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white text-xs sm:text-sm font-medium py-2 px-3 sticky top-0 z-50 text-center shadow">
        <span>{{ $config['urgencyBarText'] ?? '🔥 আজকের বিশেষ অফারে সারা বাংলাদেশে ডেলিভারি সম্পূর্ণ ফ্রি!' }}</span>
    </div>
    @endif

    <header class="bg-white border-b p-4 shadow-sm flex items-center justify-between max-w-6xl mx-auto">
        <div>
            <h1 class="text-xl font-bold uppercase text-rose-900">{{ $config['brandName'] ?? 'নূর ফ্যাশন হাউস' }}</h1>
            <p class="text-xs text-stone-500">প্রিমিয়াম উইমেন্স ফ্যাশন কালেকশন</p>
        </div>
        <div class="flex items-center gap-2">
            <button onclick="document.getElementById('tracking-modal').classList.remove('hidden')" class="border px-3 py-2 rounded text-xs font-bold text-gray-700 hover:bg-gray-100">
                অর্ডার ট্র্যাক করুন
            </button>
            <a href="#order-section" class="bg-rose-900 text-white px-5 py-2 rounded text-xs font-bold uppercase">
                অর্ডার করুন
            </a>
        </div>
    </header>

    <main class="max-w-4xl mx-auto p-4 space-y-10">
        <!-- Hero Section -->
        <section class="bg-white rounded-2xl shadow p-6 text-center space-y-4">
            <h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900">{{ $config['title'] }}</h2>
            <p class="text-sm text-gray-600">{{ $config['tagline'] }}</p>
            <div class="flex justify-center items-baseline gap-3">
                <span class="text-3xl font-black text-rose-900">৳{{ $config['discountPrice'] }}</span>
                <span class="text-lg text-gray-400 line-through">৳{{ $config['originalPrice'] }}</span>
            </div>
            @if(!empty($config['heroImages'][0]['url']))
            <img src="{{ $config['heroImages'][0]['url'] }}" alt="Product" class="rounded-xl mx-auto max-h-96 object-cover shadow" />
            @endif
        </section>

        <!-- Order Form Section -->
        <section id="order-section" class="bg-white rounded-2xl shadow p-6 border-t-4 border-rose-900">
            <h3 class="text-xl font-bold uppercase text-rose-900 mb-2">ক্যাশ অন ডেলিভারিতে অর্ডার করুন</h3>
            <p class="text-xs text-gray-500 mb-6">পণ্য হাতে পেয়ে টাকা পরিশোধ করুন। কোনো অগ্রিম টাকা লাগবে না।</p>

            <form id="orderForm" onsubmit="submitOrder(event)" class="space-y-4">
                <div>
                    <label class="block text-xs font-bold uppercase mb-1">আপনার নাম *</label>
                    <input type="text" id="fullName" required placeholder="আপনার সম্পূর্ণ নাম" class="w-full p-3 border rounded-lg text-sm" />
                </div>
                <div>
                    <label class="block text-xs font-bold uppercase mb-1">মোবাইল নম্বর *</label>
                    <input type="tel" id="mobileNumber" required placeholder="01700000000" maxlength="11" class="w-full p-3 border rounded-lg text-sm" />
                </div>
                <div>
                    <label class="block text-xs font-bold uppercase mb-1">সম্পূর্ণ ঠিকানা *</label>
                    <textarea id="address" required placeholder="বাসা/রোড নম্বর, এলাকা, থানা ও জেলা" rows="3" class="w-full p-3 border rounded-lg text-sm"></textarea>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold uppercase mb-1">ডেলিভারি এলাকা</label>
                        <select id="cityArea" class="w-full p-3 border rounded-lg text-sm">
                            <option value="inside_dhaka">ঢাকার ভেতরে (ফ্রি)</option>
                            <option value="outside_dhaka">ঢাকার বাইরে (ফ্রি)</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold uppercase mb-1">প্যাকেজ অফার</label>
                        <select id="offerId" class="w-full p-3 border rounded-lg text-sm">
                            @foreach($config['specialOffers'] as $offer)
                            <option value="{{ $offer['id'] }}">{{ $offer['title'] }} - ৳{{ $offer['price'] }}</option>
                            @endforeach
                        </select>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-xs font-bold uppercase mb-1">কালার</label>
                        <select id="colorId" class="w-full p-3 border rounded-lg text-sm">
                            @foreach($config['colors'] as $color)
                            <option value="{{ $color['id'] }}">{{ $color['bnName'] }}</option>
                            @endforeach
                        </select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold uppercase mb-1">সাইজ</label>
                        <select id="sizeId" class="w-full p-3 border rounded-lg text-sm">
                            @foreach($config['sizes'] as $size)
                            <option value="{{ $size['id'] }}">{{ $size['name'] }}</option>
                            @endforeach
                        </select>
                    </div>
                </div>

                @if(!empty($config['upsellOffer']['enabled']) && $config['upsellOffer']['enabled'])
                <div class="p-4 bg-amber-50 rounded-lg border border-amber-300 flex items-start gap-3">
                    <input type="checkbox" id="upsellAdded" class="w-5 h-5 mt-0.5 text-rose-900" />
                    <div>
                        <p class="text-sm font-bold text-rose-900">{{ $config['upsellOffer']['title'] }} (+৳{{ $config['upsellOffer']['price'] }})</p>
                        <p class="text-xs text-gray-600">{{ $config['upsellOffer']['description'] ?? '' }}</p>
                    </div>
                </div>
                @endif

                <button type="submit" class="w-full bg-rose-900 hover:bg-rose-800 text-white font-bold py-4 rounded-lg uppercase tracking-wider text-base shadow">
                    অর্ডার কনফার্ম করুন (ক্যাশ অন ডেলিভারি)
                </button>
            </form>
        </section>
    </main>

    <!-- Tracking Modal -->
    <div id="tracking-modal" class="hidden fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full p-6 relative">
            <button onclick="document.getElementById('tracking-modal').classList.add('hidden')" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-lg">✕</button>
            <h3 class="text-lg font-bold text-gray-900 mb-4">অর্ডার ট্র্যাক করুন</h3>
            <form onsubmit="searchOrder(event)" class="space-y-3">
                <input type="text" id="trackInput" placeholder="আপনার মোবাইল নম্বর বা অর্ডার আইডি" class="w-full p-3 border rounded-lg text-sm" />
                <button type="submit" class="w-full bg-rose-900 text-white py-2.5 rounded-lg font-semibold text-sm">ট্র্যাক করুন</button>
            </form>
            <div id="trackResults" class="mt-4 space-y-2 text-sm"></div>
        </div>
    </div>

    <!-- Live Sales Notification Popup -->
    @if(!empty($config['showLiveSalesPopup']) && $config['showLiveSalesPopup'])
    <div id="live-sales-popup" class="fixed bottom-4 left-4 bg-white border border-rose-200 shadow-xl rounded-2xl p-3 z-40 max-w-xs flex items-center gap-3">
        <div class="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold">🛍️</div>
        <div>
            <p class="text-xs text-emerald-600 font-semibold">ভেরিফাইড অর্ডার (২ মিনিট আগে)</p>
            <p class="text-sm font-bold text-gray-900">সানজিদা ইসলাম (মিরপুর, ঢাকা)</p>
            <p class="text-xs text-gray-500">অর্ডার করেছেন: ৩-পিস সেট</p>
        </div>
    </div>
    @endif

    <script>
        async function submitOrder(e) {
            e.preventDefault();
            const res = await fetch('/{{ $page->slug }}/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fullName: document.getElementById('fullName').value,
                    mobileNumber: document.getElementById('mobileNumber').value,
                    address: document.getElementById('address').value,
                    cityArea: document.getElementById('cityArea').value,
                    colorId: document.getElementById('colorId').value,
                    sizeId: document.getElementById('sizeId').value,
                    offerId: document.getElementById('offerId').value,
                    upsellAdded: document.getElementById('upsellAdded') ? document.getElementById('upsellAdded').checked : false,
                    upsellPrice: {{ $config['upsellOffer']['price'] ?? 290 }}
                })
            });
            const data = await res.json();
            if (res.ok) {
                if (window.confetti) confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
                alert('আপনার অর্ডার সফলভাবে সম্পন্ন হয়েছে! অর্ডার আইডি: ' + data.order.id);
                e.target.reset();
            } else {
                alert(data.message || 'অর্ডার করতে সমস্যা হয়েছে');
            }
        }

        async function searchOrder(e) {
            e.preventDefault();
            const query = document.getElementById('trackInput').value;
            const res = await fetch('/api/public/orders/track?query=' + encodeURIComponent(query));
            const data = await res.json();
            const resDiv = document.getElementById('trackResults');
            if (data.orders && data.orders.length > 0) {
                resDiv.innerHTML = data.orders.map(o => `
                    <div class="p-3 bg-gray-50 rounded border">
                        <p class="font-bold">#${o.id} - ${o.status}</p>
                        <p class="text-xs text-gray-600">${o.full_name} (${o.mobile_number})</p>
                        <p class="text-xs font-semibold text-rose-900">মোট: ৳${o.total_amount}</p>
                    </div>
                `).join('');
            } else {
                resDiv.innerHTML = '<p class="text-gray-500 text-center py-2">কোনো অর্ডার পাওয়া যায়নি</p>';
            }
        }
    </script>
</body>
</html>
