<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->rememberToken();
            $table->timestamps();
        });

        Schema::create('landing_pages', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name', 150);
            $table->string('slug', 100)->unique();
            $table->enum('status', ['draft', 'published'])->default('draft');
            $table->json('config_json');
            $table->json('sections_json');
            $table->timestamps();
        });

        Schema::create('orders', function (Blueprint $table) {
            $table->string('id', 50)->primary();
            $table->uuid('page_id')->index();
            $table->string('full_name', 100);
            $table->string('mobile_number', 20)->index();
            $table->text('address');
            $table->string('city_area', 50);
            $table->string('selected_color', 50);
            $table->string('selected_size', 20);
            $table->string('selected_offer_id', 50);
            $table->integer('quantity')->default(1);
            $table->decimal('product_price', 10, 2);
            $table->boolean('upsell_added')->default(false);
            $table->decimal('upsell_price', 10, 2)->default(0);
            $table->decimal('delivery_fee', 10, 2)->default(0);
            $table->decimal('total_amount', 10, 2);
            $table->string('status', 30)->default('Pending');
            $table->timestamps();

            $table->foreign('page_id')->references('id')->on('landing_pages')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
        Schema::dropIfExists('landing_pages');
        Schema::dropIfExists('users');
    }
};
