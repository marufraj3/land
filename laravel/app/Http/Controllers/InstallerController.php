<?php

namespace App\Http\Controllers;

use App\Models\LandingPage;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class InstallerController extends Controller
{
    public function index()
    {
        $requirements = [
            'phpVersion' => PHP_VERSION,
            'phpOk' => version_compare(PHP_VERSION, '8.2.0', '>='),
            'sqliteOk' => extension_loaded('sqlite3') || extension_loaded('pdo_sqlite') || extension_loaded('pdo_mysql'),
            'storageOk' => is_writable(storage_path()),
            'envOk' => is_writable(base_path()),
        ];

        return view('installer.wizard', compact('requirements'));
    }

    public function setup(Request $request)
    {
        $request->validate([
            'siteTitle' => 'required|string|max:150',
            'adminEmail' => 'required|email',
            'adminPassword' => 'required|string|min:6',
            'dbType' => 'nullable|string',
        ]);

        // Run migrations
        try {
            Artisan::call('migrate:fresh', ['--force' => true]);
        } catch (\Exception $e) {
            // Ignore if SQLite offline or handle custom migration
        }

        // Create Administrator
        $admin = User::updateOrCreate(
            ['email' => strtolower($request->adminEmail)],
            [
                'name' => 'Administrator',
                'password' => Hash::make($request->adminPassword),
            ]
        );

        // Load demo data if checked
        if ($request->boolean('loadDemoData', true)) {
            $this->seedDemoLandingPage();
        }

        // Mark installed in storage
        File::put(storage_path('installed.json'), json_encode([
            'installed' => true,
            'siteTitle' => $request->siteTitle,
            'installedAt' => now()->toIso8601String(),
        ], JSON_PRETTY_PRINT));

        return response()->json([
            'success' => true,
            'message' => 'ইনস্টলেশন সফলভাবে সম্পন্ন হয়েছে!',
            'adminEmail' => $admin->email,
        ]);
    }

    protected function seedDemoLandingPage()
    {
        if (LandingPage::count() > 0) {
            return;
        }

        $config = [
            'brandName' => 'নূর ফ্যাশন হাউস (Noor Fashion)',
            'title' => 'রাজকীয় প্রিমিয়াম শিফন কারচুপি এম্ব্রয়ডারি ৩-পিস সেট',
            'tagline' => '১০০% অরিজিনাল দুবাই চেরি ফ্যাব্রিক ও লাক্সারি হ্যান্ডওয়ার্ক কারচুপি কাজ | ফ্রি ডেলিভারি ও ক্যাশ অন ডেলিভারি!',
            'category' => 'Three Piece / Premium Party Wear',
            'originalPrice' => 2500,
            'discountPrice' => 1290,
            'rating' => 4.9,
            'totalReviewsCount' => 482,
            'stockCount' => 14,
            'countdownHours' => 3,
            'deliveryChargeInside' => 0,
            'deliveryChargeOutside' => 0,
            'whatsappNumber' => '8801700000000',
            'phoneNumber' => '01700000000',
            'showUrgencyBar' => true,
            'urgencyBarText' => '🔥 আজকের বিশেষ অফারে সারা বাংলাদেশে ডেলিভারি সম্পূর্ণ ফ্রি! অফার শেষ হতে বাকি: ',
            'showLiveSalesPopup' => true,
            'upsellOffer' => [
                'enabled' => true,
                'title' => '🎁 স্পেশাল অফার: ম্যাচিং প্রিমিয়াম ইনার/হিজাব সাথে নিতে চান?',
                'description' => '১০০% আরামদায়ক সুতি ইনার বা হিজাব (সাশ্রয় ৪০%)',
                'price' => 290,
                'originalPrice' => 500,
            ],
            'heroImages' => [
                ['id' => 'img-1', 'url' => 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80', 'caption' => 'সামনের ভিউ', 'type' => 'front'],
                ['id' => 'img-2', 'url' => 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80', 'caption' => 'সূক্ষ্ম কারচুপি কাজ', 'type' => 'fabric'],
            ],
            'colors' => [
                ['id' => 'col-maroon', 'name' => 'Royal Maroon', 'bnName' => 'মেরুন রয়াল', 'hex' => '#70151f', 'imageUrl' => 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80', 'inStock' => true],
                ['id' => 'col-green', 'name' => 'Emerald Green', 'bnName' => 'এমারেল্ড গ্রীন', 'hex' => '#0d5c3a', 'imageUrl' => 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80', 'inStock' => true],
            ],
            'sizes' => [
                ['id' => 'sz-m', 'name' => 'M', 'chest' => '38"', 'length' => '44"', 'sleeve' => '20"', 'fit' => 'Comfort Fit', 'inStock' => true],
                ['id' => 'sz-l', 'name' => 'L', 'chest' => '40"', 'length' => '46"', 'sleeve' => '21"', 'fit' => 'Comfort Fit', 'inStock' => true],
            ],
            'specialOffers' => [
                ['id' => 'offer-1', 'title' => '১ টি ড্রেস প্যাকেজ', 'subtitle' => '১ পিস প্রিমিয়াম ৩-পিস সেট', 'quantity' => 1, 'price' => 1290, 'originalPrice' => 2500, 'savingsText' => 'বাজেট সাশ্রয়ী ডিল'],
                ['id' => 'offer-2', 'title' => '২ টি ড্রেস ধামাকা অফার!', 'subtitle' => '২ পিস প্রিমিয়াম ৩-পিস সেট', 'quantity' => 2, 'price' => 2390, 'originalPrice' => 5000, 'isPopular' => true, 'savingsText' => 'অতিরিক্ত ৳১৯০ সাশ্রয়! + ফ্রি ডেলিভারি'],
            ],
            'trustBadges' => [
                ['title' => 'ক্যাশ অন ডেলিভারি', 'subtitle' => 'পণ্য হাতে পেয়ে পেমেন্ট করুন', 'icon' => 'Banknote'],
                ['title' => 'কোয়ালিটি চেকড', 'subtitle' => '১০০% অরিজিনাল ও ফিনিশিং', 'icon' => 'ShieldCheck'],
            ],
            'faqs' => [
                ['id' => 'faq-1', 'question' => 'পণ্য পাওয়ার পর পেমেন্ট করার সুযোগ আছে কি?', 'answer' => 'হ্যাঁ, আমাদের সব অর্ডারে সারা বাংলাদেশে সম্পূর্ণ ক্যাশ অন ডেলিভারি সুবিধা রয়েছে।'],
            ],
            'whyBuyFeatures' => [
                ['icon' => 'Award', 'title' => 'এক্সপোর্ট কোয়ালিটি চেরি ফ্যাব্রিক', 'description' => 'অত্যন্ত সফট, আরামদায়ক ও টেকসই প্রিমিয়াম দুবাই চেরি সিল্ক কাপড়ে তৈরি।'],
            ],
            'reviews' => [],
            'videoUrl' => 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            'videoPoster' => 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80',
        ];

        $demoProducts = [
            [
                'name' => 'রাজকীয় প্রিমিয়াম শিফন ৩-পিস',
                'slug' => 'royale-chiffon-3piece',
                'title' => 'রাজকীয় প্রিমিয়াম শিফন কারচুপি এম্ব্রয়ডারি ৩-পিস সেট',
                'category' => 'Three Piece',
                'price' => 1290,
                'origPrice' => 2500,
                'img' => 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
            ],
            [
                'name' => 'লাক্সারি দুবাই চেরি সিল্ক ড্রেস',
                'slug' => 'emerald-silk-party-wear',
                'title' => 'লাক্সারি দুবাই চেরি সিল্ক পার্টি ড্রেস (Emerald Edition)',
                'category' => 'Party Wear',
                'price' => 1450,
                'origPrice' => 2800,
                'img' => 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=80',
            ],
            [
                'name' => 'প্রিমিয়াম জর্জেট গর্জিয়াস থ্রি-পিস',
                'slug' => 'georgette-handwork-suit',
                'title' => 'প্রিমিয়াম জর্জেট হাতের কাজের গর্জিয়াস থ্রি-পিস',
                'category' => 'Three Piece',
                'price' => 1190,
                'origPrice' => 2200,
                'img' => 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80',
            ],
            [
                'name' => 'এক্সক্লুসিভ কাঁচি-ওয়ার্ক এম্ব্রয়ডারি',
                'slug' => 'kanchi-zari-embroidered',
                'title' => 'এক্সক্লুসিভ কাঁচি-ওয়ার্ক ও জড়ি এম্ব্রয়ডারি কালেকশন',
                'category' => 'Chiffon',
                'price' => 1590,
                'origPrice' => 3000,
                'img' => 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
            ],
        ];

        $sections = [
            'hero', 'trust', 'gallery', 'video', 'features', 'colors', 'sizes', 'reviews', 'offers', 'faq', 'order', 'finalCta'
        ];
        $sectionsJson = [];
        foreach ($sections as $index => $type) {
            $sectionsJson[] = [
                'id' => "{$type}-default",
                'type' => $type,
                'enabled' => true,
                'order' => $index,
            ];
        }

        foreach ($demoProducts as $prod) {
            $prodConfig = $config;
            $prodConfig['title'] = $prod['title'];
            $prodConfig['category'] = $prod['category'];
            $prodConfig['originalPrice'] = $prod['origPrice'];
            $prodConfig['discountPrice'] = $prod['price'];
            $prodConfig['heroImages'][0]['url'] = $prod['img'];
            $prodConfig['colors'][0]['imageUrl'] = $prod['img'];
            $prodConfig['specialOffers'][0]['price'] = $prod['price'];
            $prodConfig['specialOffers'][0]['originalPrice'] = $prod['origPrice'];

            LandingPage::create([
                'id' => (string) Str::uuid(),
                'name' => $prod['name'],
                'slug' => $prod['slug'],
                'status' => 'published',
                'config_json' => $prodConfig,
                'sections_json' => $sectionsJson,
            ]);
        }
    }
}
