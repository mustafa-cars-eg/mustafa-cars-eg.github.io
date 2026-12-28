const SHOWROOM_PHONE = "01060491800";
const SHOWROOM_WHATSAPP = "201060491800";

// بيانات السيارات مطابقة للصور المرفوعة
const carsData = [
    {
        id: 1,
        brand: "BMW",
        brandAr: "بي إم دبليو",
        model: "E40",
        year: 1992,
        price: 450000,
        condition: "مستعمل",
        fuel: "بنزين",
        mileage: "180,000 كم",
        image: "bmw-e40.jpeg",
        fit: "cover",
        desc: "سيارة كلاسيك نادرة بحالة مميزة لمحبي التميز والأصالة الألمانية."
    },
    {
        id: 2,
        brand: "BMW",
        brandAr: "بي إم دبليو",
        model: "M3",
        year: 2021,
        price: 3800000,
        condition: "مستعمل",
        fuel: "بنزين",
        mileage: "24,000 كم",
        image: "bmw-m3.jpeg",
        fit: "contain",
        desc: "أداء رياضي خارق مع تجهيزات M الكاملة وثبات استثنائي على الطريق."
    },
    {
        id: 3,
        brand: "BMW",
        brandAr: "بي إم دبليو",
        model: "M4",
        year: 2022,
        price: 4200000,
        condition: "مستعمل",
        fuel: "بنزين",
        mileage: "18,000 كم",
        image: "bmw-m4.jpeg",
        fit: "cover",
        desc: "كوبيه رياضية هجومية بتصميم جذاب ومحرك قوي جداً."
    },
    {
        id: 4,
        brand: "BMW",
        brandAr: "بي إم دبليو",
        model: "M5",
        year: 2021,
        price: 4500000,
        condition: "مستعمل",
        fuel: "بنزين",
        mileage: "22,000 كم",
        image: "bmw-m5.jpeg",
        fit: "cover",
        desc: "فخامة تنفيذية مع قوة خارقة تجمع بين الراحة والأداء الرياضي."
    },
    {
        id: 5,
        brand: "BMW",
        brandAr: "بي إم دبليو",
        model: "X6",
        year: 2022,
        price: 3900000,
        condition: "مستعمل",
        fuel: "بنزين",
        mileage: "29,000 كم",
        image: "bmw-x6.jpeg",
        fit: "contain",
        desc: "SUV كوبيه فاخرة بحضور قوي ومساحة داخلية مريحة."
    },
    {
        id: 6,
        brand: "Kia",
        brandAr: "كيا",
        model: "K3",
        year: 2023,
        price: 1150000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "kia-k3.jpeg",
        fit: "contain",
        desc: "سيدان عائلية أنيقة اقتصادية ومجهزة بأحدث أنظمة الأمان."
    },
    {
        id: 7,
        brand: "Hyundai",
        brandAr: "هيونداي",
        model: "Accent",
        year: 2022,
        price: 780000,
        condition: "مستعمل",
        fuel: "بنزين",
        mileage: "38,000 كم",
        image: "hyundai-accent.jpeg",
        fit: "contain",
        desc: "اقتصادية جداً في استهلاك البنزين ومناسبة للاستخدام اليومي داخل المدينة."
    },
    {
        id: 8,
        brand: "Hyundai",
        brandAr: "هيونداي",
        model: "Elantra",
        year: 2023,
        price: 1250000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "hyundai-elantra.jpeg",
        fit: "contain",
        desc: "تصميم عصري جذاب وراحة ممتازة في السفر والمدينة."
    },
    {
        id: 9,
        brand: "Hyundai",
        brandAr: "هيونداي",
        model: "Tucson",
        year: 2022,
        price: 1750000,
        condition: "مستعمل",
        fuel: "بنزين",
        mileage: "31,000 كم",
        image: "hyundai-tucson.jpeg",
        fit: "contain",
        desc: "SUV عائلية واسعة من الأكثر طلباً في السوق المصري."
    },
    {
        id: 10,
        brand: "Volkswagen",
        brandAr: "فولكس فاجن",
        model: "Tiguan",
        year: 2021,
        price: 1950000,
        condition: "مستعمل",
        fuel: "بنزين",
        mileage: "41,000 كم",
        image: "volkswagen-golf.jpeg",
        fit: "contain",
        desc: "SUV ألمانية عملية وثابتة على الطرق السريعة بجودة تصنيع عالية."
    },
    {
        id: 11,
        brand: "Skoda",
        brandAr: "سكودا",
        model: "Kodiaq",
        year: 2022,
        price: 2150000,
        condition: "مستعمل",
        fuel: "بنزين",
        mileage: "34,000 كم",
        image: "skoda-kodiaq.jpeg",
        fit: "contain",
        desc: "SUV عائلية فسيحة 7 راكب بصندوق أمتعة عملي وتجهيزات مريحة."
    },
    {
        id: 12,
        brand: "Cupra",
        brandAr: "كوبرا",
        model: "Formentor",
        year: 2023,
        price: 2350000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "cupra-formentor.jpeg",
        fit: "contain",
        desc: "تصميم شبابي هجومي وأداء رياضي ممتع مع تقنيات حديثة."
    },
    {
        id: 13,
        brand: "Mercedes",
        brandAr: "مرسيدس",
        model: "C-Class",
        year: 2023,
        price: 3650000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mercedes-c-class.jpeg",
        fit: "contain",
        desc: "فخامة مرسيدس المعروفة وتقنيات قيادة ومقصورة داخلية متطورة."
    },
    {
        id: 14,
        brand: "Toyota",
        brandAr: "تويوتا",
        model: "Camry",
        year: 2022,
        price: 1850000,
        condition: "مستعمل",
        fuel: "هجين",
        mileage: "27,000 كم",
        image: "toyota-camry.jpeg",
        fit: "contain",
        desc: "اعتمادية تويوتا المعروفة مع راحة ممتازة وكفاءة عالية في الوقود."
    },
    {
        id: 15,
        brand: "Audi",
        brandAr: "أودي",
        model: "Q5",
        year: 2023,
        price: 2950000,
        condition: "مستعمل",
        fuel: "بنزين",
        mileage: "19,000 كم",
        image: "audi-q5.jpg",
        fit: "contain",
        desc: "جودة ألمانية فاخرة وراحة فائقة في القيادة اليومية والسفر."
    },
    {
        id: 16,
        brand: "Kia",
        brandAr: "كيا",
        model: "Sportage",
        year: 2024,
        price: 2150000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "kia-sportage.jpg",
        fit: "cover",
        desc: "تصميم عصري جريء ومساحة عائلية ممتازة مع تجهيزات أمان كاملة."
    },
    {
        id: 17,
        brand: "Toyota",
        brandAr: "تويوتا",
        model: "Corolla",
        year: 2024,
        price: 1450000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "toyota-corolla.jpg",
        fit: "cover",
        desc: "أكثر سيدان اعتمادية في مصر باستهلاك وقود اقتصادي وراحة عالية."
    },
    {
        id: 18,
        brand: "Nissan",
        brandAr: "نيسان",
        model: "Sunny",
        year: 2024,
        price: 780000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "nissan-sunny.jpg",
        fit: "cover",
        desc: "عملية واقتصادية جداً وصيانتها وقطع غيارها متوفرة في كل مكان."
    },
    {
        id: 19,
        brand: "MG",
        brandAr: "إم جي",
        model: "ZS",
        year: 2024,
        price: 1050000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mg-zs.jpg",
        fit: "cover",
        desc: "كروس أوفر عملية بتجهيزات عصرية وقيمة ممتازة مقابل السعر."
    },
    {
        id: 20,
        brand: "Chery",
        brandAr: "شيري",
        model: "Tiggo 7 Pro",
        year: 2024,
        price: 1380000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "chery-tiggo-7-pro.jpg",
        fit: "cover",
        desc: "SUV عائلية واسعة بمواصفات رفاهية متكاملة وسقف بانوراما."
    },
    {
        id: 21,
        brand: "Mercedes",
        brandAr: "مرسيدس",
        model: "GLC 300",
        year: 2024,
        price: 5400000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mercedes-glc-300.jpg",
        fit: "cover",
        desc: "فخامة مرسيدس في SUV أنيقة بدفع رباعي ونظام قيادة ذكي."
    },
    {
        id: 22,
        brand: "Porsche",
        brandAr: "بورش",
        model: "Macan",
        year: 2024,
        price: 6800000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "porsche-macan.jpg",
        fit: "cover",
        desc: "SUV رياضية فاخرة بأداء بورش الحقيقي وثبات مذهل على الطرق."
    },
    {
        id: 23,
        brand: "LandRover",
        brandAr: "رينج روفر",
        model: "Evoque",
        year: 2024,
        price: 5900000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "range-rover-evoque.jpg",
        fit: "cover",
        desc: "أناقة بريطانية فريدة مع مقصورة فاخرة وحضور مميز على الطريق."
    },
    {
        id: 24,
        brand: "Mercedes",
        brandAr: "مرسيدس",
        model: "E200",
        year: 2024,
        price: 5200000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mercedes-e200.jpg",
        fit: "cover",
        desc: "سيدان تنفيذية فاخرة بأحدث شاشات وأنظمة أمان مرسيدس بنز."
    },
    {
        id: 25,
        brand: "BMW",
        brandAr: "بي إم دبليو",
        model: "X5",
        year: 2024,
        price: 6500000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "bmw-x5.jpg",
        fit: "cover",
        desc: "قوة وفخامة ألمانية كاملة التجهيزات في فئة SUV الكبيرة."
    },
    {
        id: 26,
        brand: "Toyota",
        brandAr: "تويوتا",
        model: "Fortuner",
        year: 2024,
        price: 3600000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "toyota-fortuner.jpg",
        fit: "cover",
        desc: "SUV 7 راكب دفع رباعي قوية جداً ومثالية للعائلات والسفر."
    },
    {
        id: 27,
        brand: "Jetour",
        brandAr: "جيتور",
        model: "X70 Plus",
        year: 2024,
        price: 1550000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "jetour-x70-plus.jpg",
        fit: "cover",
        desc: "SUV عائلية فسيحة 7 مقاعد بتصميم فاخر وتجهيزات تكنولوجية غنية."
    },
    {
        id: 28,
        brand: "Peugeot",
        brandAr: "بيجو",
        model: "3008",
        year: 2024,
        price: 2250000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "peugeot-3008.jpg",
        fit: "cover",
        desc: "تصميم فرنسي مبتكر ومقصورة i-Cockpit العصرية مع قيادة مريحة."
    },
    {
        id: 29,
        brand: "Chevrolet",
        brandAr: "شيفروليه",
        model: "Optra",
        year: 2024,
        price: 820000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "chevrolet-optra.jpg",
        fit: "cover",
        desc: "سيدان عائلية عملية اقتصادية ومناسبة للاستخدام اليومي."
    },
    {
        id: 30,
        brand: "Renault",
        brandAr: "رينو",
        model: "Duster",
        year: 2024,
        price: 1280000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "renault-duster.jpg",
        fit: "cover",
        desc: "SUV عملية ومرتفعة عن الأرض مثالية للطرق المصرية والسفر."
    },
    {
        id: 31,
        brand: "Mitsubishi",
        brandAr: "ميتسوبيشي",
        model: "Eclipse Cross",
        year: 2024,
        price: 1680000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mitsubishi-eclipse-cross.jpg",
        fit: "cover",
        desc: "كروس أوفر يابانية موثوقة بتصميم رياضي أنيق واقتصاد ممتاز."
    },
    {
        id: 32,
        brand: "Mazda",
        brandAr: "مازدا",
        model: "CX-5",
        year: 2024,
        price: 2450000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mazda-cx5.jpg",
        fit: "cover",
        desc: "جودة تصنيع يابانية فاخرة مع قيادة ممتعة وتصميم راقٍ."
    },
    {
        id: 33,
        brand: "Honda",
        brandAr: "هوندا",
        model: "Civic",
        year: 2024,
        price: 1950000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "honda-civic.jpg",
        fit: "cover",
        desc: "سيدان رياضية شبابية باعتمادية هوندا المعروفة وثبات رائع."
    },
    {
        id: 34,
        brand: "Jeep",
        brandAr: "جيب",
        model: "Grand Cherokee",
        year: 2024,
        price: 5800000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "jeep-grand-cherokee.jpg",
        fit: "cover",
        desc: "قوة دفع رباعي أمريكية فاخرة بمساحة واسعة وتجهيزات كاملة."
    },
    {
        id: 35,
        brand: "Ford",
        brandAr: "فورد",
        model: "Mustang GT",
        year: 2024,
        price: 4900000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "ford-mustang.jpg",
        fit: "cover",
        desc: "أيقونة السيارات الرياضية الأمريكية بمحرك قوي وتصميم هجومي."
    },
    {
        id: 36,
        brand: "Tesla",
        brandAr: "تسلا",
        model: "Model 3",
        year: 2024,
        price: 2950000,
        condition: "جديد",
        fuel: "كهرباء",
        mileage: "0 كم",
        image: "tesla-model-3.jpg",
        fit: "cover",
        desc: "سيارة كهربائية بالكامل بمدى طويل وتسارع مذهل وتقنيات ذكية."
    },
    {
        id: 37,
        brand: "Audi",
        brandAr: "أودي",
        model: "A4",
        year: 2024,
        price: 3350000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "audi-a4.jpg",
        fit: "cover",
        desc: "سيدان ألمانية أنيقة تجمع بين الهدوء والفخامة والأداء الرياضي."
    },
    {
        id: 38,
        brand: "Lexus",
        brandAr: "لكزس",
        model: "RX 350",
        year: 2024,
        price: 6200000,
        condition: "جديد",
        fuel: "هجين",
        mileage: "0 كم",
        image: "lexus-rx350.jpg",
        fit: "cover",
        desc: "فخامة يابانية استثنائية وهدوء فائق مع منظومة هجينة اقتصادية."
    },
    {
        id: 39,
        brand: "Volvo",
        brandAr: "فولفو",
        model: "XC90",
        year: 2024,
        price: 5600000,
        condition: "جديد",
        fuel: "هجين",
        mileage: "0 كم",
        image: "volvo-xc90.jpg",
        fit: "cover",
        desc: "SUV 7 راكب أوروبية بأعلى معايير الأمان والفخامة الإسكندنافية."
    },
    {
        id: 40,
        brand: "LandRover",
        brandAr: "رينج روفر",
        model: "Sport",
        year: 2024,
        price: 9500000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "range-rover-sport.jpg",
        fit: "cover",
        desc: "قمة الفخامة والأداء الرياضي في فئة الـ SUV الفاخرة الكبيرة."
    },
    {
        id: 41,
        brand: "Hyundai",
        brandAr: "هيونداي",
        model: "Santa Fe",
        year: 2024,
        price: 3350000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "hyundai-santa-fe.jpg",
        fit: "cover",
        desc: "SUV عائلية فاخرة بتصميم عصري جديد ومساحة داخلية رحبة وتجهيزات أمان متكاملة."
    },
    {
        id: 42,
        brand: "Kia",
        brandAr: "كيا",
        model: "Sorento",
        year: 2024,
        price: 3250000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "kia-sorento.jpg",
        fit: "cover",
        desc: "سيارة دفع رباعي 7 راكب عملية ومريحة بتكنولوجيا متطورة وأداء ثابت."
    },
    {
        id: 43,
        brand: "Kia",
        brandAr: "كيا",
        model: "Carnival",
        year: 2024,
        price: 3800000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "kia-carnival.jpg",
        fit: "cover",
        desc: "ميني فان فاخرة للعائلات الكبيرة بمقصورة واسعة وراحة استثنائية في السفر."
    },
    {
        id: 44,
        brand: "Mercedes",
        brandAr: "مرسيدس",
        model: "S500",
        year: 2024,
        price: 12500000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mercedes-s500.jpg",
        fit: "cover",
        desc: "أيقونة الفخامة الألمانية بأحدث أنظمة القيادة الذكية وراحة لا تضاهى."
    },
    {
        id: 45,
        brand: "Mercedes",
        brandAr: "مرسيدس",
        model: "G63 AMG",
        year: 2024,
        price: 19500000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mercedes-g63.jpg",
        fit: "cover",
        desc: "وحش الطرق الوعرة والمدينة بمحرك V8 خارق وحضور استثنائي لا يخطئه أحد."
    },
    {
        id: 46,
        brand: "BMW",
        brandAr: "بي إم دبليو",
        model: "740i",
        year: 2024,
        price: 11200000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "bmw-740i.jpg",
        fit: "cover",
        desc: "سيدان تنفيذية فارهة بتصميم جريء وتجهيزات ترفيه خلفية متكاملة."
    },
    {
        id: 47,
        brand: "BMW",
        brandAr: "بي إم دبليو",
        model: "X7",
        year: 2024,
        price: 11800000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "bmw-x7.jpg",
        fit: "cover",
        desc: "أكبر SUV فاخرة من بي إم دبليو بثلاثة صفوف مقاعد وأداء ديناميكي مميز."
    },
    {
        id: 48,
        brand: "Porsche",
        brandAr: "بورش",
        model: "Cayenne",
        year: 2024,
        price: 10500000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "porsche-cayenne.jpg",
        fit: "cover",
        desc: "SUV رياضية بامتياز تجمع بين فخامة بورش اليومية وتسارع سيارات السباق."
    },
    {
        id: 49,
        brand: "Porsche",
        brandAr: "بورش",
        model: "911 Carrera",
        year: 2024,
        price: 14500000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "porsche-911.jpg",
        fit: "cover",
        desc: "الأسطورة الرياضية الخالدة بتصميمها الأيقوني وتوجيهها الدقيق على الطريق."
    },
    {
        id: 50,
        brand: "Audi",
        brandAr: "أودي",
        model: "Q8",
        year: 2024,
        price: 7800000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "audi-q8.jpg",
        fit: "cover",
        desc: "كروس أوفر كوبيه فاخرة بنظام Quattro للدفع الرباعي وشاشات داخلية رقمية بالكامل."
    },
    {
        id: 51,
        brand: "Toyota",
        brandAr: "تويوتا",
        model: "Land Cruiser",
        year: 2024,
        price: 8900000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "toyota-land-cruiser.jpg",
        fit: "cover",
        desc: "ملك الصحراء والطرق الصعبة باعتمادية أسطورية ومساحة فاخرة لجميع الرحلات."
    },
    {
        id: 52,
        brand: "Toyota",
        brandAr: "تويوتا",
        model: "RAV4",
        year: 2024,
        price: 2650000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "toyota-rav4.jpg",
        fit: "cover",
        desc: "SUV يابانية عملية وموفرة في الاستهلاك وتحتفظ بقيمتها في السوق المصري."
    },
    {
        id: 53,
        brand: "Nissan",
        brandAr: "نيسان",
        model: "X-Trail",
        year: 2024,
        price: 2250000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "nissan-xtrail.jpg",
        fit: "cover",
        desc: "سيارة عائلية مريحة بتصميم أنيق ومساحة تخزين واسعة وأنظمة أمان حديثة."
    },
    {
        id: 54,
        brand: "Nissan",
        brandAr: "نيسان",
        model: "Qashqai",
        year: 2024,
        price: 1650000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "nissan-qashqai.jpg",
        fit: "cover",
        desc: "كروس أوفر مدمجة مثالية للمدينة باقتصاد ممتاز في الوقود وتجهيزات ذكية."
    },
    {
        id: 55,
        brand: "Skoda",
        brandAr: "سكودا",
        model: "Superb",
        year: 2024,
        price: 2550000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "skoda-superb.jpg",
        fit: "cover",
        desc: "سيدان أوروبية رحبة جداً بمستوى عزل وراحة ممتاز وقيمة قوية مقابل السعر."
    },
    {
        id: 56,
        brand: "Volkswagen",
        brandAr: "فولكس فاجن",
        model: "Passat",
        year: 2024,
        price: 2600000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "volkswagen-passat.jpg",
        fit: "cover",
        desc: "سيدان ألمانية كلاسيكية بثبات عالٍ على الطرق السريعة ومقصورة عملية وأنيقة."
    },
    {
        id: 57,
        brand: "MG",
        brandAr: "إم جي",
        model: "RX5",
        year: 2024,
        price: 1550000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mg-rx5.jpg",
        fit: "cover",
        desc: "SUV شبابية اقتصادية بتصميم رياضي وشاشة وسطية كبيرة وتجهيزات غنية."
    },
    {
        id: 58,
        brand: "Jetour",
        brandAr: "جيتور",
        model: "Dashing",
        year: 2024,
        price: 1750000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "jetour-dashing.jpg",
        fit: "cover",
        desc: "تصميم مستقبلي جريء ومقصورة عصرية بتكنولوجيا ذكية تلفت الأنظار في كل مكان."
    },
    {
        id: 59,
        brand: "Chery",
        brandAr: "شيري",
        model: "Tiggo 8 Pro",
        year: 2024,
        price: 1780000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "chery-tiggo-8-pro.jpg",
        fit: "cover",
        desc: "SUV عائلية 7 راكب بتجهيزات فخمة وسقف بانوراما وسعر منافس في فئتها."
    },
    {
        id: 60,
        brand: "Tesla",
        brandAr: "تسلا",
        model: "Model Y",
        year: 2024,
        price: 3900000,
        condition: "جديد",
        fuel: "كهرباء",
        mileage: "0 كم",
        image: "tesla-model-y.jpg",
        fit: "cover",
        desc: "سيارة كهربائية بالكامل بمدى قيادة ممتاز وأداء صامت وتسارع فوري متطور."
    },
    {
        id: 61,
        brand: "Mercedes",
        brandAr: "مرسيدس",
        model: "A200",
        year: 2024,
        price: 2950000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mercedes-a200.jpg",
        fit: "cover",
        desc: "هاتشباك ألمانية شبابية فاخرة بتصميم عصري ونظام MBUX الذكي."
    },
    {
        id: 62,
        brand: "Mercedes",
        brandAr: "مرسيدس",
        model: "CLA 200",
        year: 2024,
        price: 3400000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mercedes-cla200.jpg",
        fit: "cover",
        desc: "كوبيه أربعة أبواب انسيابية بطابع رياضي جريء وفخامة مرسيدس."
    },
    {
        id: 63,
        brand: "Mercedes",
        brandAr: "مرسيدس",
        model: "GLE 450",
        year: 2024,
        price: 8800000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mercedes-gle450.jpg",
        fit: "cover",
        desc: "SUV ألمانية فاخرة بأداء قوي ومقصورة رحبة وتجهيزات أمان شاملة."
    },
    {
        id: 64,
        brand: "BMW",
        brandAr: "بي إم دبليو",
        model: "320i",
        year: 2024,
        price: 3650000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "bmw-320i.jpg",
        fit: "cover",
        desc: "السيدان الرياضية الأكثر طلباً بتوجيه دقيق وثبات عالٍ على الطريق."
    },
    {
        id: 65,
        brand: "BMW",
        brandAr: "بي إم دبليو",
        model: "X3",
        year: 2024,
        price: 4750000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "bmw-x3.jpg",
        fit: "cover",
        desc: "SUV مدمجة فاخرة تجمع بين العملية اليومية وأداء بي إم دبليو الديناميكي."
    },
    {
        id: 66,
        brand: "Audi",
        brandAr: "أودي",
        model: "Q7",
        year: 2024,
        price: 7200000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "audi-q7.jpg",
        fit: "cover",
        desc: "سيارة عائلية فخمة بثلاثة صفوف مقاعد ونظام Quattro للدفع الرباعي."
    },
    {
        id: 67,
        brand: "Audi",
        brandAr: "أودي",
        model: "A6",
        year: 2024,
        price: 4600000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "audi-a6.jpg",
        fit: "cover",
        desc: "سيدان تنفيذية أنيقة بعزل صوتي ممتاز وشاشات رقمية متطورة."
    },
    {
        id: 68,
        brand: "Porsche",
        brandAr: "بورش",
        model: "Panamera",
        year: 2024,
        price: 11800000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "porsche-panamera.jpg",
        fit: "cover",
        desc: "سيدان رياضية فارهة تجمع بين رحابة الصالون وتسارع سيارات السباق."
    },
    {
        id: 69,
        brand: "Toyota",
        brandAr: "تويوتا",
        model: "Yaris",
        year: 2024,
        price: 1150000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "toyota-yaris.jpg",
        fit: "cover",
        desc: "سيدان اقتصادية عملية ومثالية للمشاوير اليومية بأقل مصاريف تشغيل."
    },
    {
        id: 70,
        brand: "Toyota",
        brandAr: "تويوتا",
        model: "C-HR",
        year: 2024,
        price: 1980000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "toyota-chr.jpg",
        fit: "cover",
        desc: "كروس أوفر جريئة بتصميم شبابي مميز واعتمادية تويوتا المعروفة."
    },
    {
        id: 71,
        brand: "Toyota",
        brandAr: "تويوتا",
        model: "Prado",
        year: 2024,
        price: 6800000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "toyota-prado.jpg",
        fit: "cover",
        desc: "سيارة طرق وعرة أسطورية بتصميم جديد وقوة تحمل استثنائية."
    },
    {
        id: 72,
        brand: "Hyundai",
        brandAr: "هيونداي",
        model: "Bayon",
        year: 2024,
        price: 1290000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "hyundai-bayon.jpg",
        fit: "cover",
        desc: "كروس أوفر مدمجة وعملية للمدينة بتصميم عصري واستهلاك وقود ممتاز."
    },
    {
        id: 73,
        brand: "Hyundai",
        brandAr: "هيونداي",
        model: "Palisade",
        year: 2024,
        price: 4150000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "hyundai-palisade.jpg",
        fit: "cover",
        desc: "أكبر SUV عائلية من هيونداي برحابة فائقة وتجهيزات رفاهية متكاملة."
    },
    {
        id: 74,
        brand: "Kia",
        brandAr: "كيا",
        model: "Cerato",
        year: 2024,
        price: 1520000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "kia-cerato.jpg",
        fit: "cover",
        desc: "سيدان محبوبة في مصر بتصميم رياضي أنيق وإعادة بيع سريعة."
    },
    {
        id: 75,
        brand: "Kia",
        brandAr: "كيا",
        model: "EV6",
        year: 2024,
        price: 3650000,
        condition: "جديد",
        fuel: "كهرباء",
        mileage: "0 كم",
        image: "kia-ev6.jpg",
        fit: "cover",
        desc: "كروس أوفر كهربائية بالكامل بتصميم مستقبلي وشحن فائق السرعة."
    },
    {
        id: 76,
        brand: "Nissan",
        brandAr: "نيسان",
        model: "Patrol",
        year: 2024,
        price: 9400000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "nissan-patrol.jpg",
        fit: "cover",
        desc: "عملاق الـ SUV الفاخر بقوة محرك جبارة وحضور مهيب على الطريق."
    },
    {
        id: 77,
        brand: "Skoda",
        brandAr: "سكودا",
        model: "Octavia",
        year: 2024,
        price: 2150000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "skoda-octavia.jpg",
        fit: "cover",
        desc: "أيقونة السيدان الأوروبية بمساحة شنطة ضخمة واعتمادية عالية."
    },
    {
        id: 78,
        brand: "Volkswagen",
        brandAr: "فولكس فاجن",
        model: "Golf 8",
        year: 2024,
        price: 2250000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "volkswagen-golf8.jpg",
        fit: "cover",
        desc: "الهاتشباك الألمانية الأشهر بتقنيات حديثة وأداء متزن ورياضي."
    },
    {
        id: 79,
        brand: "Volkswagen",
        brandAr: "فولكس فاجن",
        model: "ID.4",
        year: 2024,
        price: 2750000,
        condition: "جديد",
        fuel: "كهرباء",
        mileage: "0 كم",
        image: "volkswagen-id4.jpg",
        fit: "cover",
        desc: "SUV كهربائية عملية وواسعة بتكنولوجيا ألمانية متطورة ومدى ممتاز."
    },
    {
        id: 80,
        brand: "Peugeot",
        brandAr: "بيجو",
        model: "508",
        year: 2024,
        price: 2480000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "peugeot-508.jpg",
        fit: "cover",
        desc: "فاست باك فرنسية جذابة بمقصورة i-Cockpit وتصميم خارجي ملفت."
    },
    {
        id: 81,
        brand: "Peugeot",
        brandAr: "بيجو",
        model: "2008",
        year: 2024,
        price: 1680000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "peugeot-2008.jpg",
        fit: "cover",
        desc: "كروس أوفر أنيقة للمدينة بتجهيزات سلامة حديثة ومظهر عصري."
    },
    {
        id: 82,
        brand: "MG",
        brandAr: "إم جي",
        model: "MG 5",
        year: 2024,
        price: 980000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mg-5.jpg",
        fit: "cover",
        desc: "سيدان اقتصادية ممتازة بأفضل قيمة وتجهيزات مقابل سعرها."
    },
    {
        id: 83,
        brand: "MG",
        brandAr: "إم جي",
        model: "MG 6",
        year: 2024,
        price: 1320000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mg-6.jpg",
        fit: "cover",
        desc: "فاست باك شبابية بمحرك تيربو قوي وشكل رياضي مميز."
    },
    {
        id: 84,
        brand: "MG",
        brandAr: "إم جي",
        model: "HS",
        year: 2024,
        price: 1690000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mg-hs.jpg",
        fit: "cover",
        desc: "SUV عصرية بمقصورة جلد فخمة وسقف بانوراما ومساحة مريحة."
    },
    {
        id: 85,
        brand: "Chery",
        brandAr: "شيري",
        model: "Arrizo 5",
        year: 2024,
        price: 790000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "chery-arrizo-5.jpg",
        fit: "cover",
        desc: "سيدان اقتصادية عملية جداً ومناسبة للاستخدام اليومي والعائلي."
    },
    {
        id: 86,
        brand: "Chery",
        brandAr: "شيري",
        model: "Tiggo 4 Pro",
        year: 2024,
        price: 1080000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "chery-tiggo-4-pro.jpg",
        fit: "cover",
        desc: "كروس أوفر شبابية مرتفعة عن الأرض بسعر مناسب وتجهيزات جيدة."
    },
    {
        id: 87,
        brand: "Jetour",
        brandAr: "جيتور",
        model: "X90 Plus",
        year: 2024,
        price: 1990000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "jetour-x90-plus.jpg",
        fit: "cover",
        desc: "SUV عائلية ضخمة 7 راكب بفخامة داخلية وشاشات بانورامية."
    },
    {
        id: 88,
        brand: "Chevrolet",
        brandAr: "شيفروليه",
        model: "Captiva",
        year: 2024,
        price: 1650000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "chevrolet-captiva.jpg",
        fit: "cover",
        desc: "SUV عملية ومتوفرة بـ 7 مقاعد مع مصاريف صيانة ميسرة."
    },
    {
        id: 89,
        brand: "Chevrolet",
        brandAr: "شيفروليه",
        model: "Malibu",
        year: 2024,
        price: 1850000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "chevrolet-malibu.jpg",
        fit: "cover",
        desc: "سيدان واسعة ومريحة في السفر بثبات ممتاز على الطرق السريعة."
    },
    {
        id: 90,
        brand: "Renault",
        brandAr: "رينو",
        model: "Megane",
        year: 2024,
        price: 1480000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "renault-megane.jpg",
        fit: "cover",
        desc: "سيدان أوروبية أنيقة معروفة بالراحة العالية ونعومة التعليق."
    },
    {
        id: 91,
        brand: "Mitsubishi",
        brandAr: "ميتسوبيشي",
        model: "Outlander",
        year: 2024,
        price: 2650000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mitsubishi-outlander.jpg",
        fit: "cover",
        desc: "SUV يابانية متينة بثلاثة صفوف مقاعد واعتمادية ممتازة."
    },
    {
        id: 92,
        brand: "Mazda",
        brandAr: "مازدا",
        model: "Mazda 3",
        year: 2024,
        price: 1720000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "mazda-3.jpg",
        fit: "cover",
        desc: "تصميم ياباني فاخر وجودة خامات داخلية متفوقة في فئتها."
    },
    {
        id: 93,
        brand: "Honda",
        brandAr: "هوندا",
        model: "CR-V",
        year: 2024,
        price: 3350000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "honda-crv.jpg",
        fit: "cover",
        desc: "SUV عائلية مريحة وموثوقة بمساحة تخزين واسعة وأداء ناعم."
    },
    {
        id: 94,
        brand: "Honda",
        brandAr: "هوندا",
        model: "Accord",
        year: 2024,
        price: 3150000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "honda-accord.jpg",
        fit: "cover",
        desc: "سيدان تنفيذية يابانية معروفة بالثبات والفخامة وطول العمر."
    },
    {
        id: 95,
        brand: "Jeep",
        brandAr: "جيب",
        model: "Wrangler",
        year: 2024,
        price: 5850000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "jeep-wrangler.jpg",
        fit: "cover",
        desc: "أيقونة المغامرة والطرق الوعرة بقدرات دفع رباعي لا تعرف الحدود."
    },
    {
        id: 96,
        brand: "Ford",
        brandAr: "فورد",
        model: "Explorer",
        year: 2024,
        price: 4950000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "ford-explorer.jpg",
        fit: "cover",
        desc: "SUV أمريكية ضخمة مثالية للعائلات والسفر لمسافات طويلة."
    },
    {
        id: 97,
        brand: "Lexus",
        brandAr: "لكزس",
        model: "LX 600",
        year: 2024,
        price: 14200000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "lexus-lx600.jpg",
        fit: "cover",
        desc: "قمة الفخامة اليابانية الممزوجة بقدرات طرق وعرة استثنائية."
    },
    {
        id: 98,
        brand: "Volvo",
        brandAr: "فولفو",
        model: "XC60",
        year: 2024,
        price: 4200000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "volvo-xc60.jpg",
        fit: "cover",
        desc: "SUV إسكندنافية فاخرة بأعلى تصنيفات الأمان العالمية."
    },
    {
        id: 99,
        brand: "LandRover",
        brandAr: "رينج روفر",
        model: "Defender",
        year: 2024,
        price: 10400000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "land-rover-defender.jpg",
        fit: "cover",
        desc: "سيارة دفع رباعي بريطانية أسطورية تجمع بين الصلابة والفخامة."
    },
    {
        id: 100,
        brand: "Cupra",
        brandAr: "كوبرا",
        model: "Leon",
        year: 2024,
        price: 2380000,
        condition: "جديد",
        fuel: "بنزين",
        mileage: "0 كم",
        image: "cupra-leon.jpg",
        fit: "cover",
        desc: "هاتشباك أوروبية رياضية بتفاصيل نحاسية مميزة وأداء حماسي."
    }
];

const brandMeta = {
    BMW: { code: "BMW", ar: "بي إم دبليو" },
    Hyundai: { code: "HY", ar: "هيونداي" },
    Kia: { code: "KIA", ar: "كيا" },
    Mercedes: { code: "MB", ar: "مرسيدس" },
    Toyota: { code: "TY", ar: "تويوتا" },
    Volkswagen: { code: "VW", ar: "فولكس فاجن" },
    Skoda: { code: "SK", ar: "سكودا" },
    Cupra: { code: "CU", ar: "كوبرا" },
    Audi: { code: "AU", ar: "أودي" },
    Nissan: { code: "NS", ar: "نيسان" },
    MG: { code: "MG", ar: "إم جي" },
    Chery: { code: "CH", ar: "شيري" },
    Porsche: { code: "PR", ar: "بورش" },
    LandRover: { code: "RR", ar: "رينج روفر" },
    Jetour: { code: "JT", ar: "جيتور" },
    Peugeot: { code: "PG", ar: "بيجو" },
    Chevrolet: { code: "CHV", ar: "شيفروليه" },
    Renault: { code: "RN", ar: "رينو" },
    Mitsubishi: { code: "MT", ar: "ميتسوبيشي" },
    Mazda: { code: "MZ", ar: "مازدا" },
    Honda: { code: "HN", ar: "هوندا" },
    Jeep: { code: "JP", ar: "جيب" },
    Ford: { code: "FD", ar: "فورد" },
    Tesla: { code: "TS", ar: "تسلا" },
    Lexus: { code: "LX", ar: "لكزس" },
    Volvo: { code: "VL", ar: "فولفو" }
};

const MAX_CAR_PRICE = Math.ceil(Math.max(...carsData.map(c => c.price)) / 500000) * 500000;

// حالة الفلاتر الموحدة لمنع أي تعارض
const state = {
    query: "",
    brands: [],
    year: "",
    minPrice: 0,
    maxPrice: MAX_CAR_PRICE,
    conditions: [],
    fuels: [],
    sort: "default",
    view: "grid"
};

let favorites = JSON.parse(localStorage.getItem("moustafa_cars_favs") || "[]");

// التهيئة عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("currentYear").textContent = new Date().getFullYear();

    const priceRangeEl = document.getElementById("priceRange");
    priceRangeEl.max = MAX_CAR_PRICE;
    priceRangeEl.value = MAX_CAR_PRICE;
    document.getElementById("priceValue").textContent = MAX_CAR_PRICE.toLocaleString("en-US");

    renderDynamicStats();
    renderYearsDropdowns();
    renderBrandsAndFilters();
    updateFavoritesUI();
    renderCars();
    initHeaderInteractions();
});

// إحصائيات ديناميكية مطابقة للبيانات الفعلية
function renderDynamicStats() {
    const uniqueBrands = new Set(carsData.map(c => c.brand)).size;
    const newCount = carsData.filter(c => c.condition === "جديد").length;
    const usedCount = carsData.filter(c => c.condition === "مستعمل").length;

    animateCounter(document.getElementById("statCars"), carsData.length);
    animateCounter(document.getElementById("statBrands"), uniqueBrands);
    document.getElementById("statBreakdown").textContent = `${newCount} جديد • ${usedCount} مستعمل`;
}

function animateCounter(el, target) {
    let current = 0;
    const timer = setInterval(() => {
        current += 1;
        el.textContent = current;
        if (current >= target) {
            clearInterval(timer);
        }
    }, 45);
}

// توليد قوائم السنوات ديناميكياً من سيارات المعرض
function renderYearsDropdowns() {
    const years = [...new Set(carsData.map(c => c.year))].sort((a, b) => b - a);
    const heroYear = document.getElementById("heroYearFilter");
    const sideYear = document.getElementById("yearFilter");

    const optionsHtml = years.map(y => `<option value="${y}">${y}</option>`).join("");
    heroYear.innerHTML = `<option value="">كل السنوات</option>` + optionsHtml;
    sideYear.innerHTML = `<option value="">كل السنوات</option>` + optionsHtml;
}

// توليد الماركات وعدد سياراتها ديناميكياً
function renderBrandsAndFilters() {
    const counts = carsData.reduce((acc, car) => {
        acc[car.brand] = (acc[car.brand] || 0) + 1;
        return acc;
    }, {});

    const brandsGrid = document.getElementById("brandsGrid");
    const heroBrandFilter = document.getElementById("heroBrandFilter");
    const brandCheckboxes = document.getElementById("brandCheckboxes");

    brandsGrid.innerHTML = "";
    brandCheckboxes.innerHTML = "";
    heroBrandFilter.innerHTML = `<option value="">كل الماركات</option>`;

    Object.keys(brandMeta).forEach(brand => {
        const count = counts[brand] || 0;
        if (count === 0) return;
        const info = brandMeta[brand];

        brandsGrid.innerHTML += `
            <div class="brand-card" onclick="filterByBrand('${brand}')">
                <div class="brand-logo">${info.code}</div>
                <h3>${info.ar}</h3>
                <p>${count} ${count === 1 ? "سيارة" : "سيارات"}</p>
            </div>
        `;

        heroBrandFilter.innerHTML += `<option value="${brand}">${info.ar}</option>`;

        brandCheckboxes.innerHTML += `
            <label>
                <input type="checkbox" class="brand-checkbox" value="${brand}" onchange="onCheckboxFilterChange()">
                ${info.ar} (${count})
            </label>
        `;
    });
}

function getWhatsAppUrl(car) {
    const message = `السلام عليكم، أستفسر عن سيارة ${car.brandAr} ${car.model} موديل ${car.year} بسعر ${car.price.toLocaleString("en-US")} جنيه المعروضة في معرض المهندس مصطفى للسيارات.`;
    return `https://wa.me/${SHOWROOM_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

// تطبيق الفلاتر والترتيب ورسم السيارات
function getFilteredCars() {
    let list = carsData.filter(car => {
        const q = state.query.trim().toLowerCase();
        if (q) {
            const haystack = `${car.brand} ${car.brandAr} ${car.model} ${car.year} ${car.fuel} ${car.condition}`.toLowerCase();
            if (!haystack.includes(q)) return false;
        }

        if (state.brands.length > 0 && !state.brands.includes(car.brand)) {
            return false;
        }

        if (state.year && car.year !== Number(state.year)) {
            return false;
        }

        if (car.price < state.minPrice || car.price > state.maxPrice) {
            return false;
        }

        if (state.conditions.length > 0 && !state.conditions.includes(car.condition)) {
            return false;
        }

        if (state.fuels.length > 0 && !state.fuels.includes(car.fuel)) {
            return false;
        }

        return true;
    });

    if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (state.sort === "year-desc") list.sort((a, b) => b.year - a.year);
    if (state.sort === "year-asc") list.sort((a, b) => a.year - b.year);

    return list;
}

function handleImageError(imgEl, label) {
    const fallback = document.createElement("div");
    fallback.className = "car-img-fallback";
    fallback.innerHTML = `🚗<small>${label}</small>`;
    imgEl.replaceWith(fallback);
}

function renderCars() {
    const grid = document.getElementById("carsGrid");
    const noResults = document.getElementById("noResults");
    const countEl = document.getElementById("resultsCount");

    const list = getFilteredCars();
    countEl.textContent = `${list.length} ${list.length === 1 ? "سيارة" : "سيارات"}`;

    grid.className = state.view === "list" ? "cars-grid list-view" : "cars-grid";

    if (list.length === 0) {
        grid.innerHTML = "";
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";
    grid.innerHTML = list.map(car => {
        const isFav = favorites.includes(car.id);
        const fitClass = car.fit === "contain" ? "contain-fit" : "";
        return `
            <article class="car-card">
                <div class="car-img">
                    <img src="${car.image}" alt="${car.brandAr} ${car.model}" class="${fitClass}" loading="lazy" onerror="handleImageError(this, '${car.brand} ${car.model}')">
                    <span class="car-badge ${car.condition === "مستعمل" ? "used" : ""}">${car.condition}</span>
                    <button class="fav-icon-btn" onclick="toggleFavorite(${car.id})" aria-label="إضافة أو إزالة من المفضلة">
                        ${isFav ? "❤️" : "🤍"}
                    </button>
                </div>
                <div class="car-info">
                    <h3 class="car-title">${car.brandAr} ${car.model} ${car.year}</h3>
                    <div class="car-price">${car.price.toLocaleString("en-US")} جنيه</div>
                    <div class="car-meta">
                        <span>📅 ${car.year}</span>
                        <span>⛽ ${car.fuel}</span>
                        <span>🛣️ ${car.mileage}</span>
                    </div>
                    <div class="card-actions">
                        <button class="car-details-btn" onclick="openModal(${car.id})">عرض التفاصيل</button>
                        <a class="whatsapp-icon-btn" href="${getWhatsAppUrl(car)}" target="_blank" rel="noopener" aria-label="تواصل عبر واتساب">💬</a>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

// دوال الفلترة الموحدة
function performHeroSearch() {
    state.query = document.getElementById("heroSearchInput").value;
    const brandVal = document.getElementById("heroBrandFilter").value;
    state.brands = brandVal ? [brandVal] : [];
    state.year = document.getElementById("heroYearFilter").value;

    const priceRangeVal = document.getElementById("heroPriceFilter").value;
    if (priceRangeVal) {
        const [min, max] = priceRangeVal.split("-").map(Number);
        state.minPrice = min;
        state.maxPrice = max;
        const sliderVal = Math.min(max, MAX_CAR_PRICE);
        document.getElementById("priceRange").value = sliderVal;
        document.getElementById("priceValue").textContent = sliderVal.toLocaleString("en-US");
    } else {
        state.minPrice = 0;
        state.maxPrice = MAX_CAR_PRICE;
        document.getElementById("priceRange").value = MAX_CAR_PRICE;
        document.getElementById("priceValue").textContent = MAX_CAR_PRICE.toLocaleString("en-US");
    }

    syncSidebarCheckboxes();
    renderCars();
    document.getElementById("cars").scrollIntoView({ behavior: "smooth" });
}

function applyHeaderSearch() {
    const val = document.getElementById("headerSearchInput").value;
    state.query = val;
    document.getElementById("heroSearchInput").value = val;
    renderCars();
    document.getElementById("cars").scrollIntoView({ behavior: "smooth" });
}

function filterByBrand(brand) {
    state.brands = [brand];
    document.getElementById("heroBrandFilter").value = brand;
    syncSidebarCheckboxes();
    renderCars();
    document.getElementById("cars").scrollIntoView({ behavior: "smooth" });
}

function onCheckboxFilterChange() {
    state.brands = Array.from(document.querySelectorAll(".brand-checkbox:checked")).map(el => el.value);
    state.conditions = Array.from(document.querySelectorAll(".condition-checkbox:checked")).map(el => el.value);
    state.fuels = Array.from(document.querySelectorAll(".fuel-checkbox:checked")).map(el => el.value);
    document.getElementById("heroBrandFilter").value = state.brands.length === 1 ? state.brands[0] : "";
    renderCars();
}

function onPriceRangeInput(val) {
    state.minPrice = 0;
    state.maxPrice = Number(val);
    document.getElementById("priceValue").textContent = Number(val).toLocaleString("en-US");
    document.getElementById("heroPriceFilter").value = "";
    renderCars();
}

function onYearFilterChange(val) {
    state.year = val;
    document.getElementById("heroYearFilter").value = val;
    renderCars();
}

function onSortChange(val) {
    state.sort = val;
    renderCars();
}

function syncSidebarCheckboxes() {
    document.querySelectorAll(".brand-checkbox").forEach(cb => {
        cb.checked = state.brands.includes(cb.value);
    });
    document.getElementById("yearFilter").value = state.year;
}

function clearFilters() {
    state.query = "";
    state.brands = [];
    state.year = "";
    state.minPrice = 0;
    state.maxPrice = MAX_CAR_PRICE;
    state.conditions = [];
    state.fuels = [];
    state.sort = "default";

    document.getElementById("heroSearchInput").value = "";
    document.getElementById("headerSearchInput").value = "";
    document.getElementById("heroBrandFilter").value = "";
    document.getElementById("heroYearFilter").value = "";
    document.getElementById("heroPriceFilter").value = "";
    document.getElementById("yearFilter").value = "";
    document.getElementById("sortSelect").value = "default";
    document.getElementById("priceRange").value = MAX_CAR_PRICE;
    document.getElementById("priceValue").textContent = MAX_CAR_PRICE.toLocaleString("en-US");

    document.querySelectorAll("aside input[type='checkbox']").forEach(cb => cb.checked = false);
    renderCars();
}

function setView(view) {
    state.view = view;
    document.getElementById("gridViewBtn").classList.toggle("active", view === "grid");
    document.getElementById("listViewBtn").classList.toggle("active", view === "list");
    renderCars();
}

// المفضلة
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("moustafa_cars_favs", JSON.stringify(favorites));
    updateFavoritesUI();
    renderCars();
}

function updateFavoritesUI() {
    document.getElementById("favoritesCount").textContent = favorites.length;
    const listEl = document.getElementById("favoritesList");

    if (favorites.length === 0) {
        listEl.innerHTML = `<p style="text-align:center;color:#6B7280;margin-top:24px;">لا توجد سيارات في المفضلة حالياً.</p>`;
        return;
    }

    listEl.innerHTML = favorites.map(id => {
        const car = carsData.find(c => c.id === id);
        if (!car) return "";
        return `
            <div class="fav-item">
                <div>
                    <strong>${car.brandAr} ${car.model} (${car.year})</strong>
                    <div style="font-size:0.86rem;color:#DC2626;font-weight:800;">${car.price.toLocaleString("en-US")} جنيه</div>
                </div>
                <button class="fav-remove-btn" onclick="toggleFavorite(${car.id})">حذف</button>
            </div>
        `;
    }).join("");
}

function toggleFavoritesDrawer() {
    document.getElementById("favoritesDrawer").classList.toggle("open");
    document.getElementById("drawerBackdrop").classList.toggle("open");
}

// نافذة التفاصيل
function openModal(id) {
    const car = carsData.find(c => c.id === id);
    if (!car) return;

    const fitClass = car.fit === "contain" ? "contain-fit" : "";
    const modalBody = document.getElementById("modalBody");
    modalBody.innerHTML = `
        <div class="modal-car-img">
            <img src="${car.image}" alt="${car.brandAr} ${car.model}" class="${fitClass}" onerror="handleImageError(this, '${car.brand} ${car.model}')">
        </div>
        <div class="modal-car-header">
            <h2>${car.brandAr} ${car.model} ${car.year}</h2>
            <p class="modal-price">${car.price.toLocaleString("en-US")} جنيه</p>
        </div>
        <p class="modal-desc">${car.desc}</p>
        <div class="modal-specs">
            <div class="spec-box"><strong>الماركة:</strong> ${car.brandAr}</div>
            <div class="spec-box"><strong>سنة الصنع:</strong> ${car.year}</div>
            <div class="spec-box"><strong>الحالة:</strong> ${car.condition}</div>
            <div class="spec-box"><strong>نوع الوقود:</strong> ${car.fuel}</div>
            <div class="spec-box"><strong>العداد:</strong> ${car.mileage}</div>
            <div class="spec-box"><strong>المعرض:</strong> المهندس مصطفى - 6 أكتوبر</div>
        </div>
        <div class="modal-contact-actions">
            <a class="btn-whatsapp" href="${getWhatsAppUrl(car)}" target="_blank" rel="noopener">💬 تواصل عبر واتساب</a>
            <a class="btn-call" href="tel:${SHOWROOM_PHONE}">📞 اتصال: ${SHOWROOM_PHONE}</a>
        </div>
        <button class="modal-fav-btn" onclick="toggleFavorite(${car.id}); closeModal();">
            ${favorites.includes(car.id) ? "إزالة من المفضلة" : "❤️ إضافة إلى المفضلة"}
        </button>
    `;
    document.getElementById("carModal").classList.add("open");
}

function closeModal() {
    document.getElementById("carModal").classList.remove("open");
}

function handleModalBackdrop(e) {
    if (e.target.id === "carModal") closeModal();
}

// تفاعلات الهيدر
function initHeaderInteractions() {
    document.getElementById("searchToggle").addEventListener("click", () => {
        document.getElementById("headerSearchBar").classList.toggle("open");
        document.getElementById("headerSearchInput").focus();
    });

    document.getElementById("favoritesToggle").addEventListener("click", toggleFavoritesDrawer);

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        document.getElementById("navMenu").classList.toggle("open");
    });

    document.getElementById("heroSearchInput").addEventListener("keydown", e => {
        if (e.key === "Enter") performHeroSearch();
    });

    document.getElementById("headerSearchInput").addEventListener("keydown", e => {
        if (e.key === "Enter") applyHeaderSearch();
    });
}


// ===== مؤشر النزول للأسفل على الموبايل =====
(function initScrollDownHint() {
    const hint = document.getElementById('scrollDownHint');
    if (!hint) return;

    hint.addEventListener('click', () => {
        const carsSection = document.getElementById('cars') || document.getElementById('brands');
        if (carsSection) {
            carsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' });
        }
    });

    const toggleHint = () => {
        if (window.scrollY > 120) {
            hint.classList.add('hidden');
        } else {
            hint.classList.remove('hidden');
        }
    };

    window.addEventListener('scroll', toggleHint, { passive: true });
    toggleHint();
})();
