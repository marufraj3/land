<!DOCTYPE html>
<html lang="bn">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Laravel 11 - সিস্টেম উইজার্ড ইনস্টলার (4-Step Setup)</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.4/dist/confetti.browser.min.js"></script>
</head>
<body class="min-h-screen bg-gradient-to-br from-gray-900 via-rose-950 to-gray-900 text-gray-100 flex items-center justify-center p-4 py-10 font-sans">
    <div class="max-w-3xl w-full bg-white/95 text-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-rose-200">
        <div class="bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 p-6 sm:p-8 text-white">
            <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Laravel 11 - সিস্টেম উইজার্ড ইনস্টলার (4-Step Setup)
            </h1>
            <p class="text-xs sm:text-sm text-rose-100 mt-1">
                Production-Ready E-commerce Landing Page Builder & COD System
            </p>
        </div>

        <div class="p-6 sm:p-8" id="step-1">
            <h2 class="text-xl font-bold text-gray-900 mb-4">ধাপ ১: সার্ভার ও রিকয়ারমেন্ট যাচাই</h2>
            <div class="space-y-3 mb-6">
                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border">
                    <span class="font-semibold">PHP Version (8.2+)</span>
                    <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">{{ $requirements['phpVersion'] ?? 'PHP 8.2+' }}</span>
                </div>
                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border">
                    <span class="font-semibold">SQLite / MySQL Support</span>
                    <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">Supported</span>
                </div>
                <div class="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border">
                    <span class="font-semibold">Storage Write Permission</span>
                    <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">Writable</span>
                </div>
            </div>
            <div class="flex justify-end">
                <button onclick="showStep(2)" class="px-6 py-3 bg-rose-600 text-white font-semibold rounded-2xl">পরবর্তী ধাপে যান (Database)</button>
            </div>
        </div>

        <div class="p-6 sm:p-8 hidden" id="step-2">
            <h2 class="text-xl font-bold text-gray-900 mb-4">ধাপ ২: ডেটাবেস ও স্টোরেজ সেটআপ</h2>
            <p class="text-sm text-gray-600 mb-6">Laravel `.env` ফাইল বা SQLite WAL ডেটাবেস কনফিগারেশন।</p>
            <div class="space-y-4 mb-6">
                <div>
                    <label class="block text-sm font-semibold mb-1">ডেটাবেস কানেকশন</label>
                    <input type="text" value="sqlite" readonly class="w-full px-4 py-3 bg-gray-50 border rounded-2xl text-sm" />
                </div>
                <div>
                    <label class="block text-sm font-semibold mb-1">স্টোরেজ পাথ</label>
                    <input type="text" value="storage/app/public/uploads" readonly class="w-full px-4 py-3 bg-gray-50 border rounded-2xl text-sm" />
                </div>
            </div>
            <div class="flex justify-between">
                <button onclick="showStep(1)" class="px-5 py-2.5 text-gray-600 font-semibold">পূর্ববর্তী ধাপ</button>
                <button onclick="showStep(3)" class="px-6 py-3 bg-rose-600 text-white font-semibold rounded-2xl">পরবর্তী ধাপে যান (Admin Setup)</button>
            </div>
        </div>

        <div class="p-6 sm:p-8 hidden" id="step-3">
            <h2 class="text-xl font-bold text-gray-900 mb-4">ধাপ ৩: অ্যাডমিন অ্যাকাউন্ট ও স্টোর তথ্য</h2>
            <form id="install-form" class="space-y-4 mb-6" onsubmit="submitInstall(event)">
                <div>
                    <label class="block text-sm font-semibold mb-1">স্টোরফ্রন্ট নাম</label>
                    <input type="text" id="siteTitle" value="নূর ফ্যাশন হাউস (Noor Fashion)" required class="w-full px-4 py-3 bg-gray-50 border rounded-2xl text-sm" />
                </div>
                <div>
                    <label class="block text-sm font-semibold mb-1">অ্যাডমিন ইমেল</label>
                    <input type="email" id="adminEmail" value="admin@noorfashion.bd" required class="w-full px-4 py-3 bg-gray-50 border rounded-2xl text-sm" />
                </div>
                <div>
                    <label class="block text-sm font-semibold mb-1">অ্যাডমিন পাসওয়ার্ড</label>
                    <input type="password" id="adminPassword" placeholder="কমপক্ষে ৬ অক্ষর" required class="w-full px-4 py-3 bg-gray-50 border rounded-2xl text-sm" />
                </div>
                <div class="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <input type="checkbox" id="loadDemoData" checked class="w-5 h-5 text-emerald-600" />
                    <label for="loadDemoData" class="text-sm font-medium text-emerald-900">ডেমো প্রোডাক্ট ও ল্যান্ডিং পেজ লোড করুন</label>
                </div>
                <div class="flex justify-between pt-4 border-t">
                    <button type="button" onclick="showStep(2)" class="px-5 py-2.5 text-gray-600 font-semibold">পূর্ববর্তী ধাপ</button>
                    <button type="submit" class="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-2xl">ইনস্টলেশন সম্পন্ন করুন</button>
                </div>
            </form>
        </div>

        <div class="p-6 sm:p-8 hidden text-center" id="step-4">
            <h2 class="text-2xl font-extrabold text-gray-900 mb-2">অভিনন্দন! ইনস্টলেশন সফলভাবে সম্পন্ন হয়েছে</h2>
            <p class="text-gray-600 mb-6 text-sm">আপনার ই-কমার্স ল্যান্ডিং পেজ ও COD সিস্টেম ব্যবহারের জন্য প্রস্তুত।</p>
            <div class="flex justify-center gap-4">
                <a href="/" class="px-6 py-3 bg-gray-100 text-gray-800 font-semibold rounded-2xl">স্টোরফ্রন্ট দেখুন</a>
                <a href="/admin" class="px-8 py-3 bg-rose-600 text-white font-bold rounded-2xl">অ্যাডমিন ড্যাশবোর্ড</a>
            </div>
        </div>
    </div>

    <script>
        function showStep(num) {
            document.querySelectorAll('[id^="step-"]').forEach(el => el.classList.add('hidden'));
            document.getElementById('step-' + num).classList.remove('hidden');
        }

        async function submitInstall(e) {
            e.preventDefault();
            const res = await fetch('/api/install/setup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    siteTitle: document.getElementById('siteTitle').value,
                    adminEmail: document.getElementById('adminEmail').value,
                    adminPassword: document.getElementById('adminPassword').value,
                    loadDemoData: document.getElementById('loadDemoData').checked
                })
            });
            const data = await res.json();
            if (data.success) {
                showStep(4);
                if (window.confetti) {
                    confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
                }
            } else {
                alert(data.message || 'Error occurred');
            }
        }
    </script>
</body>
</html>
