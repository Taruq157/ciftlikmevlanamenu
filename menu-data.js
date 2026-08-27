// Çiftlik Mevlana Pide & Lahmacun Salonu Menü Verisi
const MENU_DATA = {
  restaurant: {
    name: "Çiftlik Mevlana",
    title: "Pide ve Lahmacun Salonu",
    tagline: "Geleneksel Taş Fırın Lezzeti & Konya Pide Kültürü",
    phone: "0537 811 82 58",
    phoneLink: "tel:+905378118258",
    address: "Çiftlik, İhsaniye Adnan Menderes Cd. No:75/A, 41650 Gölcük/Kocaeli",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Çiftlik+İhsaniye+Adnan+Menderes+Cd+No+75A+Gölcük+Kocaeli",
    wifiName: "Ciftlik_Mevlana_Misafir",
    wifiPass: "mevlana42",
    workingHours: "10:00 - 20:00",
    logoImage: "assets/images/logo.jpg"
  },
  mainCategories: [
    {
      id: "ana-yemekler",
      name: "Ana Yemekler",
      subtitle: "Taş Fırın Pideleri & Çıtır Lahmacun",
      image: "assets/images/pide.jpg",
      icon: "🥖",
      itemCount: "8 Çeşit Lezzet",
      badge: "🔥 Taş Fırından"
    },
    {
      id: "tatlilar",
      name: "Tatlılar",
      subtitle: "Künefe, Fırın Sütlaç, Kadayıf & Baklava",
      image: "assets/images/dessert.jpg",
      icon: "🍮",
      itemCount: "4 Çeşit Tatlı",
      badge: "✨ Hepsi 150 ₺"
    },
    {
      id: "icecekler",
      name: "İçecekler",
      subtitle: "Yayık Ayran, Soğuk Meşrubatlar & Aile Boyu",
      image: "assets/images/drinks.jpg",
      icon: "🥤",
      itemCount: "11 Çeşit İçecek",
      badge: "🧊 Soğuk & Ferah"
    }
  ],
  items: [
    // ANA YEMEKLER (PİDELER & LAHMACUN)
    {
      id: "mevlana-pide",
      categoryId: "ana-yemekler",
      subCategory: "Pideler",
      name: "Mevlana Pide",
      description: "Geleneksel Konya usulü zırh kıyması, özel eriyen kaşar peyniri, tereyağı ve fırınlanmış biber ile taş fırında pişirilir.",
      image: "assets/images/pide.jpg",
      badge: "⭐ Şefin İmzası",
      hasPortions: true,
      portions: [
        { name: "1 Porsiyon", price: 350 },
        { name: "1.5 Porsiyon", price: 500 }
      ],
      defaultPrice: 350
    },
    {
      id: "sade-etli-pide",
      categoryId: "ana-yemekler",
      subCategory: "Pideler",
      name: "Sade Etli Pide",
      description: "Özel marine edilmiş taze dana eti, domates, biber ve baharatların taş fırında buluştuğu eşsiz Konya etli ekmek lezzeti.",
      image: "assets/images/pide.jpg",
      badge: "🔥 Çok Satan",
      hasPortions: true,
      portions: [
        { name: "1 Porsiyon", price: 350 },
        { name: "1.5 Porsiyon", price: 500 }
      ],
      defaultPrice: 350
    },
    {
      id: "kasarli-pide",
      categoryId: "ana-yemekler",
      subCategory: "Pideler",
      name: "Kaşarlı Pide",
      description: "Bol bol uzayan taze kaşar peyniri ve doğal tereyağı ile taş fırından sıcak sıcak servis edilir.",
      image: "assets/images/pide.jpg",
      badge: "🧀 Bol Kaşarlı",
      hasPortions: true,
      portions: [
        { name: "1 Porsiyon", price: 350 },
        { name: "1.5 Porsiyon", price: 500 }
      ],
      defaultPrice: 350
    },
    {
      id: "kasar-sucuk-pide",
      categoryId: "ana-yemekler",
      subCategory: "Pideler",
      name: "Kaşar - Sucuk Pide",
      description: "Hakiki fermente kasap sucuğu ve nefis eriyen kaşar peynirinin harika uyumu.",
      image: "assets/images/pide.jpg",
      badge: "🌶️ Baharatlı & Leziz",
      hasPortions: true,
      portions: [
        { name: "1 Porsiyon", price: 370 },
        { name: "1.5 Porsiyon", price: 520 }
      ],
      defaultPrice: 370
    },
    {
      id: "kavurmali-kasarli-pide",
      categoryId: "ana-yemekler",
      subCategory: "Pideler",
      name: "Kavurmalı - Kaşarlı Pide",
      description: "Özel pişirilmiş lokum gibi dana kavurma ve kaliteli kaşar peyniri ile taş fırında pişen gurme lezzet.",
      image: "assets/images/pide.jpg",
      badge: "👑 Gurme Özel",
      hasPortions: true,
      portions: [
        { name: "1 Porsiyon", price: 450 },
        { name: "1.5 Porsiyon", price: 600 }
      ],
      defaultPrice: 450
    },
    {
      id: "uclu-karisik-pide",
      categoryId: "ana-yemekler",
      subCategory: "Pideler",
      name: "3'lü Karışık Pide",
      description: "Kıyma, sucuk ve kaşarın dengeli lezzetiyle hazırlanan zengin içerikli nefis pide.",
      image: "assets/images/pide.jpg",
      badge: "⚡ Favori",
      hasPortions: true,
      portions: [
        { name: "1 Porsiyon", price: 400 },
        { name: "1.5 Porsiyon", price: 600 }
      ],
      defaultPrice: 400
    },
    {
      id: "full-karisik-pide",
      categoryId: "ana-yemekler",
      subCategory: "Pideler",
      name: "Full Karışık Pide",
      description: "Kavurma, kıyma, sucuk ve bol kaşarın harmanlandığı şefin en zengin ziyafet pidesi.",
      image: "assets/images/pide.jpg",
      badge: "🏆 Ziyafet Pidesi",
      hasPortions: true,
      portions: [
        { name: "1 Porsiyon", price: 400 },
        { name: "1.5 Porsiyon", price: 600 }
      ],
      defaultPrice: 400
    },
    {
      id: "lahmacun",
      categoryId: "ana-yemekler",
      subCategory: "Lahmacun",
      name: "Taş Fırın Lahmacun",
      description: "İncecik çıtır çıtır açılan hamur, özel zırh kıyması, taze sebzeler ve baharatlar. Yanında bol yeşillik ve taze limon ile servis edilir.",
      image: "assets/images/lahmacun.jpg",
      badge: "🔥 Taş Fırın Çıtırı",
      hasPortions: false,
      price: 130,
      unit: "Adet"
    },

    // TATLILAR (Hepsi 150 TL)
    {
      id: "kunefe",
      categoryId: "tatlilar",
      name: "Künefe",
      description: "Özel peyniri, çıtır altın sarısı kadayıfı, sıcak şerbeti ve üzeri bol Antep fıstığı ile fırından yeni çıkmış sıcacık lezzet.",
      image: "assets/images/dessert.jpg",
      badge: "🔥 Sıcak Servis",
      hasPortions: false,
      price: 150,
      unit: "Porsiyon"
    },
    {
      id: "sutlac",
      categoryId: "tatlilar",
      name: "Fırın Sütlaç",
      description: "Toprak güveçte nar gibi fırınlanmış, hafif ve leziz geleneksel sütlü tatlı.",
      image: "assets/images/dessert.jpg",
      badge: "🥛 Hafif & Geleneksel",
      hasPortions: false,
      price: 150,
      unit: "Porsiyon"
    },
    {
      id: "kadayif",
      categoryId: "tatlilar",
      name: "Kadayıf",
      description: "Özenle kızartılmış çıtır tel kadayıf, bol ceviz/fıstık dolgusu ve kıvamında şerbet.",
      image: "assets/images/dessert.jpg",
      badge: "✨ Çıtır Lezzet",
      hasPortions: false,
      price: 150,
      unit: "Porsiyon"
    },
    {
      id: "baklava",
      categoryId: "tatlilar",
      name: "Baklava",
      description: "İncecik kat kat açılmış yufka, bol Antep fıstığı ve doğal tereyağlı geleneksel baklava.",
      image: "assets/images/dessert.jpg",
      badge: "🟢 Bol Fıstıklı",
      hasPortions: false,
      price: 150,
      unit: "Porsiyon"
    },

    // İÇECEKLER
    {
      id: "su",
      categoryId: "icecekler",
      name: "Su",
      description: "Doğal kaynak suyu (0.5L)",
      image: "assets/images/drinks.jpg",
      hasPortions: false,
      price: 20,
      unit: "0.5 L"
    },
    {
      id: "ayran",
      categoryId: "icecekler",
      name: "Yayık Ayran",
      description: "Geleneksel kıvamında bol köpüklü soğuk ayran.",
      image: "assets/images/drinks.jpg",
      badge: "🥛 Soğuk & Ferah",
      hasPortions: false,
      price: 50,
      unit: "Kutu / Bardak"
    },
    {
      id: "soda",
      categoryId: "icecekler",
      name: "Sade Maden Suyu (Soda)",
      description: "Doğal zengin mineralli şişe maden suyu.",
      image: "assets/images/drinks.jpg",
      hasPortions: false,
      price: 30,
      unit: "Şişe"
    },
    {
      id: "salgam",
      categoryId: "icecekler",
      name: "Şalgam Suyu",
      description: "Geleneksel acılı veya tatlı soğuk şalgam suyu.",
      image: "assets/images/drinks.jpg",
      hasPortions: false,
      price: 50,
      unit: "Şişe"
    },
    {
      id: "nigde-gazozu",
      categoryId: "icecekler",
      name: "Niğde Gazozu",
      description: "Nostaljik ferahlatıcı efsane lezzet.",
      image: "assets/images/drinks.jpg",
      badge: "🧊 Efsane",
      hasPortions: false,
      price: 60,
      unit: "Şişe"
    },
    {
      id: "kola-fanta",
      categoryId: "icecekler",
      name: "Kola / Fanta / Sprite",
      description: "Kutu 330ml soğuk meşrubat seçenekleri.",
      image: "assets/images/drinks.jpg",
      hasPortions: false,
      price: 70,
      unit: "Kutu 330ml"
    },
    {
      id: "meyve-suyu",
      categoryId: "icecekler",
      name: "Cappy Meyve Suyu",
      description: "Şeftali, vişne, karışık meyve suyu seçenekleri.",
      image: "assets/images/drinks.jpg",
      hasPortions: false,
      price: 70,
      unit: "Kutu 330ml"
    },
    {
      id: "litre-ayran",
      categoryId: "icecekler",
      name: "1 Litre Ayran",
      description: "Masalara özel aile boyu bol köpüklü ayran.",
      image: "assets/images/drinks.jpg",
      badge: "👨‍👩‍👧‍👦 Aile Boyu",
      hasPortions: false,
      price: 120,
      unit: "1 Litre"
    },
    {
      id: "litre-kola",
      categoryId: "icecekler",
      name: "1 Litre Kola",
      description: "Aile boyu 1 Litre soğuk içecek.",
      image: "assets/images/drinks.jpg",
      hasPortions: false,
      price: 120,
      unit: "1 Litre"
    },
    {
      id: "birbucuk-litre-kola",
      categoryId: "icecekler",
      name: "1.5 Litre Kola",
      description: "Büyük boy 1.5 Litre soğuk içecek.",
      image: "assets/images/drinks.jpg",
      hasPortions: false,
      price: 140,
      unit: "1.5 Litre"
    },
    {
      id: "ikibucuk-litre-kola",
      categoryId: "icecekler",
      name: "2.5 Litre Kola / Fanta",
      description: "Ekstra büyük boy 2.5 Litre soğuk meşrubat.",
      image: "assets/images/drinks.jpg",
      badge: "🎉 Mega Boy",
      hasPortions: false,
      price: 180,
      unit: "2.5 Litre"
    }
  ]
};
