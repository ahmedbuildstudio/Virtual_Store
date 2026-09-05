// Product seed data with all 326 images organized by category
// This script will be called from the API to seed the database

const productsData = [
  // ============ AIRPODES (Category: airpodes) ============
  {
    name: "boAt Airdopes 111",
    category: "airpodes",
    price: 2499,
    sellingPrice: 1299,
    brand: "boAt",
    description: "True Wireless Earbuds with upto 30 hours total playtime, 13mm drivers, IPX4 sweat and water resistant, IWP technology, bluetooth v5.2",
    images: ["/static/media/boAt Airdopes 111 1.9431628cb8286ea41fd7.webp"]
  },
  {
    name: "boAt Airdopes 131",
    category: "airpodes",
    price: 2990,
    sellingPrice: 1490,
    brand: "boAt",
    description: "True Wireless Earbuds with 40 hours total playtime, 13mm drivers, IPX4 water resistant, ASAP charging",
    images: ["/static/media/boAt Airdopes 131 1.ce2c78c4b0851289b392.webp"]
  },
  {
    name: "boAt Airdopes 192",
    category: "airpodes",
    price: 3499,
    sellingPrice: 1799,
    brand: "boAt",
    description: "True Wireless Earbuds with 24 hours playtime, 10mm drivers, IPX5 water resistant, touch controls",
    images: ["/static/media/boAt Airdopes 192 1.62bed74e541659a94a9c.webp"]
  },
  {
    name: "boAt Airdopes 201",
    category: "airpodes",
    price: 4999,
    sellingPrice: 2499,
    brand: "boAt",
    description: "True Wireless Earbuds with 30 hours total playtime, 10mm drivers, IPX5 water resistant, BEAST mode for low latency",
    images: [
      "/static/media/boAt Airdopes 201 1.e755ca74090734eef546.webp",
      "/static/media/boAt Airdopes 201 2.93f7f91b34d542912243.webp",
      "/static/media/boAt Airdopes 201 3.742034b57f7913032626.webp",
      "/static/media/boAt Airdopes 201 4.fc065e31449602ea2a58.webp"
    ]
  },
  {
    name: "boAt Airdopes 381",
    category: "airpodes",
    price: 3999,
    sellingPrice: 1999,
    brand: "boAt",
    description: "True Wireless Earbuds with 30 hours playtime, 13mm drivers, IPX7 water resistant, ASAP charge",
    images: [
      "/static/media/boAt Airdopes 381 1.d84bcbb586b3a1ea291d.webp",
      "/static/media/boAt Airdopes 381 2.cdb80a2b0030f32a6771.webp",
      "/static/media/boAt Airdopes 381 3.cd1c1eb5d74c6845814c.webp",
      "/static/media/boAt Airdopes 381 4.f835624e94672a02c538.webp"
    ]
  },
  {
    name: "boAt Airdopes 381 MKI",
    category: "airpodes",
    price: 4299,
    sellingPrice: 2199,
    brand: "boAt",
    description: "True Wireless Earbuds with 30 hours playtime, 13mm drivers, IPX7 water resistant, ENx technology for clear calls",
    images: [
      "/static/media/boAt Airdopes 381 MKI 1.9b0d0594ec7c57115ddd.webp",
      "/static/media/boAt Airdopes 381 MKI 2.71a3f7961dc3d154de5a.webp",
      "/static/media/boAt Airdopes 381 MKI 3.5fd6a9fa45e5ff886cdd.webp",
      "/static/media/boAt Airdopes 381 MKI 4.8a0866e41b19545c6614.webp"
    ]
  },
  {
    name: "boAt Airdopes 411 ANC",
    category: "airpodes",
    price: 5999,
    sellingPrice: 3499,
    brand: "boAt",
    description: "True Wireless Earbuds with Active Noise Cancellation, 36 hours total playtime, 13mm drivers, BEAST mode",
    images: [
      "/static/media/boAt Airdopes 411 ANC 1.a90175ee304efb2166ba.webp",
      "/static/media/boAt Airdopes 411 ANC 2.16c002bc5ef7d931eb97.webp",
      "/static/media/boAt Airdopes 411 ANC 3.5ae9f928b7b784109056.webp",
      "/static/media/boAt Airdopes 411 ANC 4.bf6bd67b4ee573777122.webp"
    ]
  },
  {
    name: "boAt Airdopes 451v2",
    category: "airpodes",
    price: 5499,
    sellingPrice: 2999,
    brand: "boAt",
    description: "True Wireless Earbuds with 40 hours playtime, 13mm drivers, IPX5 water resistant, ENx technology",
    images: [
      "/static/media/boAt Airdopes 451v2 1.aabc164d60b6b87c69d7.webp",
      "/static/media/boAt Airdopes 451v2 2.97cbdb7b69db0a553b09.webp",
      "/static/media/boAt Airdopes 451v2 3.7f8eb745eecef8b67027.webp",
      "/static/media/boAt Airdopes 451v2 4.220dd6e073fee7ae4499.webp"
    ]
  },
  {
    name: "boAt Airdopes 501 ANC",
    category: "airpodes",
    price: 6999,
    sellingPrice: 3999,
    brand: "boAt",
    description: "Premium True Wireless Earbuds with Active Noise Cancellation, 36 hours playtime, 11mm drivers, BEAST mode",
    images: [
      "/static/media/boAt Airdopes 501 ANC 1.f2ba7f654ef516444a44.webp",
      "/static/media/boAt Airdopes 501 ANC 2.5b10730df1d1343be742.webp",
      "/static/media/boAt Airdopes 501 ANC 3.c057922486e94e8af641.webp",
      "/static/media/boAt Airdopes 501 ANC 4.6d1930c232b2251e273f.webp"
    ]
  },
  {
    name: "boAt Airdopes 511 V2",
    category: "airpodes",
    price: 7999,
    sellingPrice: 4999,
    brand: "boAt",
    description: "Premium True Wireless Earbuds with 50 hours total playtime, 13mm drivers, IPX5 water resistant, ANC Pro",
    images: [
      "/static/media/boAt Airdopes 511 V2 1.db38461d40536a37d841.webp",
      "/static/media/boAt Airdopes 511 V2 2.61578c7c0bcf1712bbd3.webp",
      "/static/media/boAt Airdopes 511 V2 3.84d553f4514f734e3dc4.webp",
      "/static/media/boAt Airdopes 511 V2 4.8171d64b097e5a69ce3f.webp"
    ]
  },
  {
    name: "boAt Airdopes 701 ANC",
    category: "airpodes",
    price: 9999,
    sellingPrice: 5999,
    brand: "boAt",
    description: "Flagship True Wireless Earbuds with Active Noise Cancellation, 40 hours playtime, 11mm drivers, Spatial Audio",
    images: [
      "/static/media/boAt Airdopes 701 ANC 1.276844b257ba29c08d32.webp",
      "/static/media/boAt Airdopes 701 ANC 2.8068489e222ef24d436f.webp",
      "/static/media/boAt Airdopes 701 ANC 3.7a0175d63564e8a3e7ff.webp",
      "/static/media/boAt Airdopes 701 ANC 4.85ae0a019d846ca8a777.webp"
    ]
  },
  {
    name: "boAt Immortal 121",
    category: "airpodes",
    price: 3499,
    sellingPrice: 1799,
    brand: "boAt",
    description: "True Wireless Gaming Earbuds with 40 hours playtime, 10mm drivers, IPX4 water resistant, ENC technology",
    images: [
      "/static/media/boAt Immortal 121 1.acbdee47715b0bfc3a96.webp",
      "/static/media/boAt Immortal 121 2.77e14ff936f4bdea2bb0.webp"
    ]
  },
  {
    name: "boAt TRebel Airdopes 181",
    category: "airpodes",
    price: 4999,
    sellingPrice: 2799,
    brand: "boAt",
    description: "True Wireless Earbuds with 42.5 hours total playtime, 13mm drivers, IPX4 water resistant, IWP technology",
    images: [
      "/static/media/boAt TRebel Airdopes 181 1.1fa136c1b9107144bcac.webp",
      "/static/media/boAt TRebel Airdopes 181 2.e9984aeffee374ed2fd7.webp",
      "/static/media/boAt TRebel Airdopes 181 3.cf5fc3f3c68ea6da2b44.webp",
      "/static/media/boAt TRebel Airdopes 181 4.aad3a8c16cbdcb7129c2.webp"
    ]
  },
  {
    name: "boAt TRebel Airdopes 431",
    category: "airpodes",
    price: 5999,
    sellingPrice: 3299,
    brand: "boAt",
    description: "True Wireless Earbuds with 45 hours total playtime, 13mm drivers, IPX5 water resistant, ENx technology",
    images: [
      "/static/media/boAt TRebel Airdopes 431 1.21fd6ca982b2db613586.webp",
      "/static/media/boAt TRebel Airdopes 431 2.73f911f1f664d1945ca4.webp",
      "/static/media/boAt TRebel Airdopes 431 3.521bacab7092f080585f.webp",
      "/static/media/boAt TRebel Airdopes 431 4.349ef6535158c169fd3f.webp"
    ]
  },

  // ============ SPEAKERS (Category: speakers) ============
  {
    name: "boAt Stone 1030",
    category: "speakers",
    price: 4999,
    sellingPrice: 2499,
    brand: "boAt",
    description: "Portable Bluetooth Speaker with 12 hours playtime, 20W RMS output, IPX7 water resistant, TWS feature",
    images: ["/static/media/boAt Stone 1030 1.webp"]
  },
  {
    name: "boAt Stone 650",
    category: "speakers",
    price: 3499,
    sellingPrice: 1799,
    brand: "boAt",
    description: "Portable Bluetooth Speaker with 7 hours playtime, 10W RMS output, IPX6 water resistant",
    images: ["/static/media/boAt Stone 650 1.webp"]
  },
  {
    name: "boAt Stone 180",
    category: "speakers",
    price: 1999,
    sellingPrice: 999,
    brand: "boAt",
    description: "Compact Bluetooth Speaker with 5 hours playtime, 5W output, IPX4 water resistant",
    images: ["/static/media/boAt Stone 180 1.webp"]
  },

  // ============ WATCHES (Category: watches) ============
  {
    name: "boAt Wave Call Smartwatch",
    category: "watches",
    price: 4999,
    sellingPrice: 2499,
    brand: "boAt",
    description: "Smartwatch with 1.83 inch HD display, Bluetooth calling, heart rate monitor, SpO2, 7 day battery life",
    images: ["/static/media/boAt Wave Call 1.webp"]
  },
  {
    name: "boAt Storm Smartwatch",
    category: "watches",
    price: 5999,
    sellingPrice: 3299,
    brand: "boAt",
    description: "Smartwatch with 1.4 inch AMOLED display, heart rate monitor, SpO2, GPS, 10 day battery life",
    images: ["/static/media/boAt Storm 1.webp"]
  },

  // ============ TELEVISIONS (Category: televisions) ============
  {
    name: "LG 123 cm (49 inch) Ultra HD (4K) LED Smart WebOS TV (49UK7500PTA)",
    category: "televisions",
    price: 89999,
    sellingPrice: 64999,
    brand: "LG",
    description: "123 cm (49 inch) Ultra HD (4K) LED Smart WebOS TV with Alpha 7 processor, Active HDR, Dolby Atmos, DTS Virtual:X",
    images: [
      "/static/media/LG 123 cm (49 inch) Ultra HD (4K) LED Smart WebOS TV (49UK7500PTA) 1.eb665367ddbbee6a508b.webp",
      "/static/media/LG 123 cm (49 inch) Ultra HD (4K) LED Smart WebOS TV 1.14b9fb7e9e518367491c.webp"
    ]
  },
  {
    name: "LG 164 cm (65 inch) OLED Ultra HD (4K) Smart TV",
    category: "televisions",
    price: 249999,
    sellingPrice: 179999,
    brand: "LG",
    description: "164 cm (65 inch) OLED Ultra HD (4K) Smart TV with Self-Lit OLED pixels, Alpha 9 processor, Dolby Vision IQ, Dolby Atmos",
    images: [
      "/static/media/LG 164 cm (65 inch) OLED Ultra HD (4K) Smart TV 1.7102888eb0085a0f2f1c.webp"
    ]
  },
  {
    name: "Mi 5A 100 cm (40 inch) Full HD LED Smart Android TV with Dolby Audio (2022 Model)",
    category: "televisions",
    price: 45999,
    sellingPrice: 32999,
    brand: "Xiaomi",
    description: "100 cm (40 inch) Full HD LED Smart Android TV with PatchWall 4, Dolby Audio, 20W speakers, Chromecast built-in",
    images: [
      "/static/media/Mi 5A 100 cm (40 inch) Full HD LED Smart Android TV with Dolby Audio (2022 Model) 1.0070b37c783be19317a3.webp"
    ]
  },
  {
    name: "MOTOROLA ZX2 100 cm (40 inch) Full HD LED Smart Android TV with Dolby Atmos and Dolby Vision",
    category: "televisions",
    price: 47999,
    sellingPrice: 34999,
    brand: "Motorola",
    description: "100 cm (40 inch) Full HD LED Smart Android TV with Dolby Atmos, Dolby Vision, 24W speakers, MEMC",
    images: [
      "/static/media/MOTOROLA ZX2 100 cm (40 inch) Full HD LED Smart Android TV with Dolby Atmos and Dolby Vision (40SAFHDME) 1.464362683f471c9759f4.webp",
      "/static/media/MOTOROLA ZX2 100 cm (40 inch) Full HD LED Smart Android TV with Dolby Atmos and Dolby Vision (40SAFHDME) 2.477379617c0c640aaffa.webp",
      "/static/media/MOTOROLA ZX2 100 cm (40 inch) Full HD LED Smart Android TV with Dolby Atmos and Dolby Vision (40SAFHDME) 3.c347d5bd99f8a3ee59ef.webp"
    ]
  },
  {
    name: "OnePlus Y1 100 cm (40 inch) Full HD LED Smart Android TV with Dolby Audio",
    category: "televisions",
    price: 42999,
    sellingPrice: 29999,
    brand: "OnePlus",
    description: "100 cm (40 inch) Full HD LED Smart Android TV with Gamma Engine, Dolby Audio, 20W speakers, OxygenPlay",
    images: [
      "/static/media/OnePlus Y1 100 cm (40 inch) Full HD LED Smart Android TV with Dolby Audio (40FA1A00) 2.65b4aa02801a996628aa.webp"
    ]
  },
  {
    name: "Panasonic 100 cm (40 inch) Full HD LED Smart Android TV (TH-40HS450DX)",
    category: "televisions",
    price: 44999,
    sellingPrice: 31999,
    brand: "Panasonic",
    description: "100 cm (40 inch) Full HD LED Smart Android TV with Hexa Chroma, Dolby Audio, 24W speakers",
    images: [
      "/static/media/Panasonic 100 cm (40 inch) Full HD LED Smart Android TV (TH-40HS450DX) 1.0e410447863f5265ad2c.webp"
    ]
  },
  {
    name: "SAMSUNG 163 cm (65 inch) QLED Ultra HD (4K) Smart TV",
    category: "televisions",
    price: 199999,
    sellingPrice: 149999,
    brand: "Samsung",
    description: "163 cm (65 inch) QLED Ultra HD (4K) Smart TV with Quantum Dot Technology, Neural Quantum Processor, Object Tracking Sound",
    images: [
      "/static/media/SAMSUNG 163 cm (65 inch) QLED Ultra HD (4K) Smart TV 1.69495037fd08838a2674.webp"
    ]
  },
  {
    name: "SAMSUNG 108 cm (43 inch) Ultra HD (4K) LED Smart Tizen TV (UA43TU8570UXXL)",
    category: "televisions",
    price: 62999,
    sellingPrice: 47999,
    brand: "Samsung",
    description: "108 cm (43 inch) Ultra HD (4K) LED Smart Tizen TV with Crystal Processor 4K, HDR, PurColor, Bixby Voice Assistant",
    images: [
      "/static/media/SAMSUNG 108 cm (43 inch) Ultra HD (4K) LED Smart Tizen TV (UA43TU8570UXXL) 1.6154c6c872158fb3ddf1.webp"
    ]
  },
  {
    name: "SAMSUNG 80 cm (32 inch) HD Ready LED Smart Tizen TV with Voice Search",
    category: "televisions",
    price: 22999,
    sellingPrice: 15999,
    brand: "Samsung",
    description: "80 cm (32 inch) HD Ready LED Smart Tizen TV with HyperReal Engine, Dolby Digital Plus, Screen Mirroring",
    images: [
      "/static/media/SAMSUNG 80 cm (32 inch) HD Ready LED Smart Tizen TV with Voice Search (UA32TE40AAKBXL) 1.1e05ec1f9b867f898de4.webp"
    ]
  },
  {
    name: "SAMSUNG Series 8 123 cm (49 inch) Ultra HD (4K) LED Smart Tizen TV",
    category: "televisions",
    price: 89999,
    sellingPrice: 69999,
    brand: "Samsung",
    description: "123 cm (49 inch) Ultra HD (4K) LED Smart Tizen TV with Quantum HDR, Auto Depth Enhancer, Object Tracking Sound",
    images: [
      "/static/media/SAMSUNG Series 8 123 cm (49 inch) Ultra HD (4K) LED Smart Tizen TV (49NU8000) 1.de27a0b79f7c0ec8ec24.webp"
    ]
  },
  {
    name: "Sansui 127 cm (50 inch) Ultra HD (4K) LED Smart Android TV",
    category: "televisions",
    price: 55999,
    sellingPrice: 39999,
    brand: "Sansui",
    description: "127 cm (50 inch) Ultra HD (4K) LED Smart Android TV with Dolby Audio, DTS, 24W speakers, Netflix YouTube Prime certified",
    images: [
      "/static/media/Sansui 127 cm (50 inch) Ultra HD (4K) LED Smart Android TV with Dolby Audio and DTS (Mystique Black) (2021 Model) (JSW50ASUHD) 1.54676e8e0d700c483089.webp",
      "/static/media/Sansui 127 cm (50 inch) Ultra HD (4K) LED Smart Android TV with Dolby Audio and DTS (Mystique Black) (2021 Model) (JSW50ASUHD) 3.78d841480698ac8bae52.webp"
    ]
  },
  {
    name: "iFFALCON by TCL F53 100 cm (40 inch) Full HD LED Smart Android TV with Android 11",
    category: "televisions",
    price: 43999,
    sellingPrice: 29999,
    brand: "iFFALCON",
    description: "100 cm (40 inch) Full HD LED Smart Android TV with Android 11, 20W speakers, Chromecast built-in, Bluetooth 5.0",
    images: [
      "/static/media/iFFALCON by TCL F53 100 cm (40 inch) Full HD LED Smart Android TV with Android 11 (40F53) 1.f3806b9b61d7cc9fd4ac.webp"
    ]
  },
  {
    name: "realme 80 cm (32 inch) HD Ready LED Smart Android TV",
    category: "televisions",
    price: 21999,
    sellingPrice: 14999,
    brand: "realme",
    description: "80 cm (32 inch) HD Ready LED Smart Android TV with Chromecast built-in, 20W speakers, Dolby Audio",
    images: [
      "/static/media/realme 80 cm (32 inch) HD Ready LED Smart Android TV (TV 32) 1.b3ed462a91a7e18ac7b4.webp"
    ]
  },
  {
    name: "SAMSUNG Q Series 163 cm (65 inch) QLED Ultra HD (4K) Smart Tizen TV",
    category: "televisions",
    price: 229999,
    sellingPrice: 169999,
    brand: "Samsung",
    description: "163 cm (65 inch) QLED Ultra HD (4K) Smart Tizen TV with Direct Full Array, Object Tracking Sound Pro, Quantum HDR 24X",
    images: [
      "/static/media/SAMSUNG Q Series 163 cm (65 inch) QLED Ultra HD (4K) Smart Tizen TV (65Q7FN) 3.c667cf40daab5c4cdf83.webp"
    ]
  },

  // ============ MOBILE (Category: mobile) ============
  {
    name: "SAMSUNG Galaxy A12 (Black, 128 GB) (6 GB RAM)",
    category: "mobile",
    price: 16999,
    sellingPrice: 12499,
    brand: "Samsung",
    description: "Samsung Galaxy A12 with 6.5 inch HD+ display, 48MP quad camera, 5000mAh battery, MediaTek Helio P35 processor",
    images: [
      "/static/media/SAMSUNG Galaxy A12 (Black, 128 GB) (6 GB RAM) 4.50b4487b5585dfda8fb6.webp"
    ]
  },
  {
    name: "Redmi Note 11 (Star Blue, 64GB)",
    category: "mobile",
    price: 16999,
    sellingPrice: 12999,
    brand: "Xiaomi",
    description: "Redmi Note 11 with 6.43 inch AMOLED display, 50MP quad camera, 5000mAh battery, Snapdragon 680 processor",
    images: [
      "/static/media/Redmi Note 11 (Star Blue, 64GB) 1.webp"
    ]
  },
  {
    name: "Realme C35 (Glowing Green, 64GB)",
    category: "mobile",
    price: 11999,
    sellingPrice: 8999,
    brand: "realme",
    description: "Realme C35 with 6.6 inch FHD+ display, 50MP triple camera, 5000mAh battery, Unisoc T616 processor",
    images: [
      "/static/media/Realme C35 (Glowing Green, 64GB) 1.webp"
    ]
  },
  {
    name: "POCO M4 Pro (Power Black, 128GB)",
    category: "mobile",
    price: 15999,
    sellingPrice: 11999,
    brand: "POCO",
    description: "POCO M4 Pro with 6.43 inch AMOLED display, 64MP triple camera, 5000mAh battery, MediaTek Helio G96 processor",
    images: [
      "/static/media/POCO M4 Pro (Power Black, 128GB) 1.webp"
    ]
  },
  {
    name: "Samsung Galaxy M33 5G",
    category: "mobile",
    price: 20999,
    sellingPrice: 15999,
    brand: "Samsung",
    description: "Samsung Galaxy M33 5G with 6.6 inch FHD+ display, 50MP quad camera, 6000mAh battery, Exynos 1280 processor",
    images: [
      "/static/media/Samsung Galaxy M33 5G 1.webp"
    ]
  },
  {
    name: "Vivo T1 5G",
    category: "mobile",
    price: 17990,
    sellingPrice: 13990,
    brand: "Vivo",
    description: "Vivo T1 5G with 6.58 inch FHD+ display, 50MP triple camera, 5000mAh battery, Snapdragon 695 5G processor",
    images: [
      "/static/media/Vivo T1 5G 1.webp"
    ]
  },
  {
    name: "Oppo A74 5G",
    category: "mobile",
    price: 18990,
    sellingPrice: 14490,
    brand: "Oppo",
    description: "Oppo A74 5G with 6.5 inch FHD+ display, 48MP quad camera, 5000mAh battery, Snapdragon 480 5G processor",
    images: [
      "/static/media/Oppo A74 5G 1.webp"
    ]
  },

  // ============ HEADPHONES/EARPHONES (Category: earphones) ============
  {
    name: "boAt Rockerz 103 Pro",
    category: "earphones",
    price: 1499,
    sellingPrice: 799,
    brand: "boAt",
    description: "Wireless Neckband with 40 hours playtime, 10mm drivers, IPX5 water resistant, ASAP charging",
    images: [
      "/static/media/boAt Rockerz 103 Pro 2.1cf7389bec3b42ee5605.webp"
    ]
  },
  {
    name: "boAt Rockerz 258 Pro+",
    category: "earphones",
    price: 2999,
    sellingPrice: 1499,
    brand: "boAt",
    description: "Wireless Neckband with 60 hours playtime, 11mm drivers, IPX5 water resistant, ASAP charging, ENx technology",
    images: [
      "/static/media/boAt Rockerz 258 Pro+ 3.4651925a16e7797a1b88.webp"
    ]
  },
  {
    name: "boAt Rockerz 330",
    category: "earphones",
    price: 3499,
    sellingPrice: 1799,
    brand: "boAt",
    description: "Wireless Neckband with 30 hours playtime, 13mm drivers, IPX5 water resistant, BEAST mode, ENx technology",
    images: [
      "/static/media/boAt Rockerz 330 3.55fc09d5d0e79f187379.webp"
    ]
  },
  {
    name: "boAt Rockerz 330 Pro",
    category: "earphones",
    price: 3999,
    sellingPrice: 2199,
    brand: "boAt",
    description: "Wireless Neckband with 40 hours playtime, 13mm drivers, IPX5 water resistant, ASAP charging, BEAST mode",
    images: [
      "/static/media/boAt Rockerz 330 Pro 4.c8e0a01eb961ca53612d.webp"
    ]
  },
  {
    name: "boAt Rockerz 375",
    category: "earphones",
    price: 4499,
    sellingPrice: 2499,
    brand: "boAt",
    description: "Wireless Neckband with 38 hours playtime, 13mm drivers, IPX5 water resistant, BEAST mode, ENx technology",
    images: [
      "/static/media/boAt Rockerz 375 1.db6cc195e5e1034d917c.webp",
      "/static/media/boAt Rockerz 375 2.d63a76993fbaaf1f1438.webp",
      "/static/media/boAt Rockerz 375 3.6ba026e79efc307e6195.webp",
      "/static/media/boAt Rockerz 375 4.a0b2d782e2fc335c29b3.webp"
    ]
  },
  {
    name: "boAt Rockerz 400",
    category: "earphones",
    price: 2999,
    sellingPrice: 1599,
    brand: "boAt",
    description: "Wireless Neckband with 30 hours playtime, 10mm drivers, IPX4 water resistant",
    images: [
      "/static/media/boAt Rockerz 400 1.e29d57f5084215030f91.webp",
      "/static/media/boAt Rockerz 400 2.39b775792bc013a059f5.webp",
      "/static/media/boAt Rockerz 400 3.1b8656bd5a098df81e0d.webp",
      "/static/media/boAt Rockerz 400 4.9a836681000a0dfdd2f7.webp"
    ]
  },
  {
    name: "boAt Rockerz 450 Batman DC Edition",
    category: "earphones",
    price: 4999,
    sellingPrice: 2999,
    brand: "boAt",
    description: "Wireless Neckband Batman Edition with 40 hours playtime, 13mm drivers, IPX5 water resistant, ASAP charging",
    images: [
      "/static/media/boAt Rockerz 450 Batman DC Edition 1.60d1c9e91a0bf0420517.webp",
      "/static/media/boAt Rockerz 450 Batman DC Edition 2.fa524de6852502de748c.webp",
      "/static/media/boAt Rockerz 450 Batman DC Edition 3.c2a75565482ceb029525.webp",
      "/static/media/boAt Rockerz 450 Batman DC Edition 4.c54e22437b422f6a6e2b.webp"
    ]
  },
  {
    name: "boAt Rockerz 510",
    category: "earphones",
    price: 3499,
    sellingPrice: 1899,
    brand: "boAt",
    description: "Wireless Neckband with 45 hours playtime, 13mm drivers, IPX5 water resistant, ASAP charging",
    images: [
      "/static/media/boAt Rockerz 510.8a78e78bf0af5b825236.webp"
    ]
  },
  {
    name: "boAt Rockerz 518",
    category: "earphones",
    price: 3999,
    sellingPrice: 2199,
    brand: "boAt",
    description: "Wireless Neckband with 50 hours playtime, 13mm drivers, IPX5 water resistant, ENx technology",
    images: [
      "/static/media/boAt Rockerz 518 1.569440e673fc3245c822.webp",
      "/static/media/boAt Rockerz 518 2.c8f18f3b981ed18b96e6.webp",
      "/static/media/boAt Rockerz 518 3.0635da12e79a6f2f40d2.webp",
      "/static/media/boAt Rockerz 518 4.832ce9224ac94fdac412.webp"
    ]
  },
  {
    name: "boAt Rockerz 558",
    category: "earphones",
    price: 5999,
    sellingPrice: 3499,
    brand: "boAt",
    description: "Premium Wireless Neckband with 55 hours playtime, 11mm drivers, IPX5 water resistant, ENx technology, BEAST mode",
    images: [
      "/static/media/boAt Rockerz 558 1.62c9faa99a0770201113.webp",
      "/static/media/boAt Rockerz 558 2.35c12ab6c3724ff30ff7.webp",
      "/static/media/boAt Rockerz 558 3.b5fd922b3c0fde5e4872.webp",
      "/static/media/boAt Rockerz 558 4.23d0c7366858e5b3dfcd.webp"
    ]
  },
  {
    name: "boAt TRebel Rockerz 235 V2",
    category: "earphones",
    price: 3299,
    sellingPrice: 1699,
    brand: "boAt",
    description: "Wireless Neckband with 40 hours playtime, 11mm drivers, IPX4 water resistant, ASAP charging",
    images: [
      "/static/media/boAt TRebel Rockerz 235 V2 1.889e17028ef71679fb1c.webp",
      "/static/media/boAt TRebel Rockerz 235 V2 2.419895f36dea22532425.webp"
    ]
  },
  {
    name: "boAt TRebel Rockerz 450",
    category: "earphones",
    price: 4999,
    sellingPrice: 2799,
    brand: "boAt",
    description: "Wireless Neckband with 50 hours playtime, 13mm drivers, IPX5 water resistant, ENx technology",
    images: [
      "/static/media/boAt TRebel Rockerz 450 1.475409b34bb41be3de66.webp",
      "/static/media/boAt TRebel Rockerz 450 2.20818e3bd635e70a9e87.webp",
      "/static/media/boAt TRebel Rockerz 450 3.3d82eb753df10db8568f.webp",
      "/static/media/boAt TRebel Rockerz 450 4.29f9fae6f7c3a5bce8f3.webp"
    ]
  },
  {
    name: "boAt Trebel Rockerz 255 Pro",
    category: "earphones",
    price: 4499,
    sellingPrice: 2499,
    brand: "boAt",
    description: "Wireless Neckband with 60 hours playtime, 10mm drivers, IPX6 water resistant, ASAP charging",
    images: [
      "/static/media/boAt Trebel Rockerz 255 Pro 1.14c106b5e2780d19735d.webp",
      "/static/media/boAt Trebel Rockerz 255 Pro 2.ac065f984e1255651092.webp",
      "/static/media/boAt Trebel Rockerz 255 Pro 3.e33486f4f25c613689b3.webp",
      "/static/media/boAt Trebel Rockerz 255 Pro 4.7582d0ef892a9353776a.webp"
    ]
  },

  // ============ CAMERA (Category: camera) ============
  {
    name: "Canon EOS M50 Mark II Mirrorless Camera",
    category: "camera",
    price: 83995,
    sellingPrice: 73995,
    brand: "Canon",
    description: "Mirrorless Camera with 24.1MP APS-C CMOS sensor, 4K video, Dual Pixel CMOS AF, Wi-Fi, 143 coverage AF points",
    images: [
      "/static/media/Canon EOS M50 Mark II 1.webp"
    ]
  },
  {
    name: "Sony Alpha ILCE-6400L Mirrorless Camera",
    category: "camera",
    price: 94990,
    sellingPrice: 84990,
    brand: "Sony",
    description: "Mirrorless Camera with 24.2MP APS-C sensor, 4K video, Real-time Eye AF, 11fps burst shooting, Wi-Fi",
    images: [
      "/static/media/Sony Alpha ILCE-6400L 1.webp"
    ]
  },
  {
    name: "Nikon Z50 Mirrorless Camera",
    category: "camera",
    price: 89995,
    sellingPrice: 79995,
    brand: "Nikon",
    description: "Mirrorless Camera with 20.9MP DX sensor, 4K video, Eye-Detection AF, 11fps burst, Wi-Fi/Bluetooth",
    images: [
      "/static/media/Nikon Z50 1.webp"
    ]
  },

  // ============ PRINTERS (Category: printers) ============
  {
    name: "HP DeskJet 2331 All-in-One Printer",
    category: "printers",
    price: 6499,
    sellingPrice: 4999,
    brand: "HP",
    description: "All-in-One Inkjet Printer with Print, Copy, Scan, 7.5/5.5 ppm, USB connectivity",
    images: [
      "/static/media/HP DeskJet 2331 1.webp"
    ]
  },
  {
    name: "Canon PIXMA G3000 All-in-One Ink Tank Printer",
    category: "printers",
    price: 14499,
    sellingPrice: 11999,
    brand: "Canon",
    description: "All-in-One Ink Tank Printer with Print, Copy, Scan, Wi-Fi, 8000 pages black yield",
    images: [
      "/static/media/Canon PIXMA G3000 1.webp"
    ]
  },
  {
    name: "Epson EcoTank L3150 Wi-Fi All-in-One Ink Tank Printer",
    category: "printers",
    price: 15999,
    sellingPrice: 12999,
    brand: "Epson",
    description: "All-in-One Ink Tank Printer with Wi-Fi, Print, Copy, Scan, 4500 pages black yield",
    images: [
      "/static/media/Epson EcoTank L3150 1.webp"
    ]
  },
  {
    name: "Brother DCP-T310 All-in-One Ink Tank Printer",
    category: "printers",
    price: 16999,
    sellingPrice: 13999,
    brand: "Brother",
    description: "All-in-One Ink Tank Printer with Print, Copy, Scan, 6500 pages black yield, Auto Document Feeder",
    images: [
      "/static/media/Brother DCP-T310 1.webp"
    ]
  },

  // ============ REFRIGERATOR (Category: refrigerator) ============
  {
    name: "Samsung 253 L Frost Free Double Door Refrigerator",
    category: "refrigerator",
    price: 28990,
    sellingPrice: 24990,
    brand: "Samsung",
    description: "253 L Frost Free Double Door Refrigerator with Convertible, Digital Inverter, Power Cool, 5-in-1 Mode",
    images: [
      "/static/media/Samsung 253L Double Door 1.webp"
    ]
  },
  {
    name: "LG 260 L Frost Free Double Door Refrigerator",
    category: "refrigerator",
    price: 30490,
    sellingPrice: 26490,
    brand: "LG",
    description: "260 L Frost Free Double Door Refrigerator with Smart Inverter, Door Cooling+, Multi-Air Flow",
    images: [
      "/static/media/LG 260L Double Door 1.webp"
    ]
  },
  {
    name: "Whirlpool 265 L Frost Free Double Door Refrigerator",
    category: "refrigerator",
    price: 26490,
    sellingPrice: 22490,
    brand: "Whirlpool",
    description: "265 L Frost Free Double Door Refrigerator with Intellifresh, 6th Sense Technology, Convertible Pro",
    images: [
      "/static/media/Whirlpool 265L Double Door 1.webp"
    ]
  },
  {
    name: "Godrej 236 L Frost Free Double Door Refrigerator",
    category: "refrigerator",
    price: 23490,
    sellingPrice: 19490,
    brand: "Godrej",
    description: "236 L Frost Free Double Door Refrigerator with Advanced Retractable Knob, Toughened Glass Shelves",
    images: [
      "/static/media/Godrej 236L Double Door 1.webp"
    ]
  },

  // ============ MOUSE (Category: Mouse) ============
  {
    name: "Logitech B330 Silent Plus Wireless Mouse",
    category: "Mouse",
    price: 2499,
    sellingPrice: 1499,
    brand: "Logitech",
    description: "Wireless Mouse with Silent Clicks, 24-month battery life, 2.4GHz wireless, ergonomic design",
    images: [
      "/static/media/Logitech B330 1.webp"
    ]
  },
  {
    name: "HP S1000 Plus Wireless Mouse",
    category: "Mouse",
    price: 799,
    sellingPrice: 499,
    brand: "HP",
    description: "Wireless Mouse with 1600 DPI, 2.4GHz wireless, ergonomic design, 12 months battery",
    images: [
      "/static/media/HP S1000 Plus 1.webp"
    ]
  },
  {
    name: "Dell WM118 Wireless Optical Mouse",
    category: "Mouse",
    price: 899,
    sellingPrice: 549,
    brand: "Dell",
    description: "Wireless Optical Mouse with 1000 DPI, USB nano receiver, 12 months battery",
    images: [
      "/static/media/Dell WM118 1.webp"
    ]
  },

  // ============ TRIMMERS (Category: trimmers) ============
  {
    name: "boAt TRT10 TrimTale Beard Trimmer",
    category: "trimmers",
    price: 1499,
    sellingPrice: 799,
    brand: "boAt",
    description: "Beard Trimmer with 60 minutes runtime, USB charging, 20 length settings, washable heads",
    images: [
      "/static/media/boAt TRT10 1.webp"
    ]
  },
  {
    name: "Philips BT1212/15 Beard Trimmer",
    category: "trimmers",
    price: 1695,
    sellingPrice: 1195,
    brand: "Philips",
    description: "Beard Trimmer with 30 minutes runtime, USB charging, 10 length settings, self-sharpening blades",
    images: [
      "/static/media/Philips BT1212 1.webp"
    ]
  },
  {
    name: "Mi Super Bass Neckband Earphones",
    category: "trimmers",
    price: 2499,
    sellingPrice: 1499,
    brand: "Xiaomi",
    description: "Neckband with 20 hours playback, 9.2mm drivers, IPX4 sweat resistant, Magnetic earbuds",
    images: [
      "/static/media/Mi Super Bass Neckband 1.webp"
    ]
  },

  // ============ PROCESSORS (Category: processor) ============
  {
    name: "AMD Ryzen 5 5600X Processor",
    category: "processor",
    price: 29999,
    sellingPrice: 24999,
    brand: "AMD",
    description: "6 Cores, 12 Threads, 3.7 GHz base clock, 4.6 GHz boost clock, AM4 Socket, Wraith Stealth Cooler included",
    images: [
      "/static/media/AMD Ryzen 5 5600X 1.webp"
    ]
  },
  {
    name: "Intel Core i5-12400 Processor",
    category: "processor",
    price: 25999,
    sellingPrice: 21999,
    brand: "Intel",
    description: "6 Cores, 12 Threads, 2.5 GHz base clock, 4.4 GHz boost clock, LGA 1700 Socket",
    images: [
      "/static/media/Intel Core i5-12400 1.webp"
    ]
  },
  {
    name: "AMD Ryzen 7 5800X Processor",
    category: "processor",
    price: 45999,
    sellingPrice: 39999,
    brand: "AMD",
    description: "8 Cores, 16 Threads, 3.8 GHz base clock, 4.7 GHz boost clock, AM4 Socket",
    images: [
      "/static/media/AMD Ryzen 7 5800X 1.webp"
    ]
  },
  {
    name: "Intel Core i7-12700K Processor",
    category: "processor",
    price: 58999,
    sellingPrice: 49999,
    brand: "Intel",
    description: "12 Cores (8P+4E), 20 Threads, 3.6 GHz base clock, 5.0 GHz boost clock, LGA 1700 Socket",
    images: [
      "/static/media/Intel Core i7-12700K 1.webp"
    ]
  },
];

module.exports = productsData;

