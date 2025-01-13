// Create an object for the translation data
const translations = {
    "en": {
      "searchPlaceholder": "Search for products",
        "searchButton": "Search",
        "christmasTree": "christmas Tree",
        "product1_name": "Fluffy New Year's Christmas tree with dense cones and retractable stems 210 cm 95SN14-210",
        "product2_name": "Snow-covered Christmas tree 210 cm 18SN22-210",
        "product3_name": "Christmas tree with snow effect, cones and berries 210 cm 18SN31-210",
        "product4_name": "Christmas tree with snow effect, cones and berries 270 cm 18SN31-270",
        "product5_name": "Christmas tree with snow effect, cones and berries 300 cm 18SN31-300",
        "product6_name": "Snow-covered silicone Christmas tree with cones and berries 180 cm 18SN46-180",
        "product7_name": "Snow covered silicone Christmas tree with cones and berries 210 cm 18SN46-210",
        "product8_name": "Snow covered silicone Christmas tree with cones and berries 240 cm 18SN46-240",
        "product9_name": "Snow covered silicone Christmas tree with cones and berries 270 cm 18SN46-270",
        "product10_name": "Snow covered silicone Christmas tree with cones and berries 300 cm 18SN46-300",
        "product11_name": "Snow-covered heavy silicone Christmas tree with cones 180 cm 18SN40-180",
        "product12_name": "Snow-covered heavy silicone Christmas tree with cones 180 cm 18SN40-180",
        "product13_name": "Cordless drill with 2 batteries and docking station DEWALT 26V",
        "product14_name": "MAKITA four-piece: screwdriver, screwdriver, ac. perforator, ac. angle grinder (bargalka) with carbonless motor (2X 36V, 5.0AH LI-ION battery)",
        "product15_name": "MAKITA TRIPLE: SCREWDRIVER, SAW BLADE, PRESSURE WASHER (2X 36V, 5.0AH LI-ION BATTERY))",
        "product16_name": "DEWALT DOUBLE: SCREWDRIVER WRENCH COMBO (2X 20V, 5.0AH LI-ION BATTERY)",
        "product17_name": "Cordless hammer drill with 2 batteries and docking station MAKITA 28V",
        "product18_name": "Cordless screwdriver DEWALT 36V with more than 50 accessories",
        "homeLink": "Home",
        "contactLink": "Contact",
        "infoLink": "About",
        "howToBuyLink": "How to Buy",
        "deliveryLink": "Delivery Terms",
        "warrantyLink": "Warranty",
        "registrationLink": "Registration",
        "authorizationLink": "Authorization",
        "cartLink": "cart"
    },
    "ka": {
      "searchPlaceholder": "პროდუქციის ძებნა",
        "searchButton": "ძიება",
        "christmasTree": "ნაძვის ხეები",
        "product1_name": "ფუმფულა საახალწლო ნაძვის ხე ხშირი წიწვებითა და გადმოსაშლელი ღეროებით 210 სმ 95SN14-210",
        "product2_name": "დათოვლილი ნაძვის ხე 210 სმ 18SN22-210",
        "product3_name": "საახალწლო ნაძვის ხე თოვლის ეფექტით, გირჩებითა და კენკრებით 210 სმ 18SN31-210",
        "product4_name": "საახალწლო ნაძვის ხე თოვლის ეფექტით, გირჩებითა და კენკრებით 270 სმ 18SN31-270",
        "product5_name": "საახალწლო ნაძვის ხე თოვლის ეფექტით, გირჩებითა და კენკრებით 300 სმ 18SN31-300",
        "product6_name": "დათოვლილი სილიკონის წიწვებიანი ნაძვის ხე გირჩებითა და კენკრებით 180 სმ 18SN46-180",
        "product7_name": "დათოვლილი სილიკონის წიწვებიანი ნაძვის ხე გირჩებითა და კენკრებით 210 სმ 18SN46-210",
        "product8_name": "დათოვლილი სილიკონის წიწვებიანი ნაძვის ხე გირჩებითა და კენკრებით 240 სმ 18SN46-240",
        "product9_name": "დათოვლილი სილიკონის წიწვებიანი ნაძვის ხე გირჩებითა და კენკრებით 270 სმ 18SN46-270",
        "product10_name": "დათოვლილი სილიკონის წიწვებიანი ნაძვის ხე გირჩებითა და კენკრებით 300 სმ 18SN46-300",
        "product11_name": "დათოვლილი დამძიმებული სილიკონის წიწვებიანი ნაძვის ხე გირჩებით 180 სმ 18SN40-180",
        "product12_name": "დათოვლილი დამძიმებული სილიკონის წიწვებიანი ნაძვის ხე გირჩებით 210 სმ 18SN40-210",
        "product13_name": "აკუმულატორული ბურღ სახრახნისი 2 ელემენტითა და დოკ სადგურით DEWALT 26V",
        "product14_name": "MAKITA-ს ოთხეული: სახრახნისი, ქანჩსახრახნი, აკ.პერფერატორი, აკ.კუთხსახეხი (ბარგალკა) უნახშირო ძრავით (2X 36V, 5.0AH LI-ION-ის ელემენტით)",
        "product15_name": "MAKITA-ს სამეული: სახრახნისი, ხერხის პირი, წნევით სარეცხი აპარატი (2X 36V, 5.0AH LI-ION-ის აკუმულატორით)",
        "product16_name": "DEWALT-ის ორეული: სახრახნისისა და ქანჩსახრახნის კომბო (2X 20V, 5.0AH LI-ION-ის ელემენტით)",
        "product17_name": "აკუმულატორული ბურღ სახრახნისი ჩაქუჩის ფუნქციით, 2 ელემენტითა და დოკ სადგურით MAKITA 28V",
        "product18_name": "აკუმულატორული სახრახნისი DEWALT 36V 50-ზე მეტი აქსესუარით",
        "homeLink": "მთავარი",
        "contactLink": "კონტაქტი",
        "infoLink": "ძირითადი ინფორმაცია",
        "howToBuyLink": "როგორ შევიძინოთ",
        "deliveryLink": "მიწოდების პირობები",
        "warrantyLink": "გარანტია",
        "registrationLink": "რეგისტრაცია",
        "authorizationLink": "ავტორიზაცია",
        "cartLink": "კალათი"
    }
  };
  
  // Function to change language
  function changeLanguage(lang) {
    const elements = document.querySelectorAll('[data-translate]');
    
    elements.forEach(element => {
      const key = element.getAttribute('data-translate');
      if (translations[lang] && translations[lang][key]) {
        element.innerHTML = translations[lang][key];
      }
    });
  
    // Change the page title as well
    document.title = translations[lang].title;
  }
  
  // Event listener for the language select dropdown
  document.getElementById('languageSelect').addEventListener('change', function() {
    const lang = this.value;
    changeLanguage(lang);
  });
  
  // Set initial language
  changeLanguage('ka'); // Set default to Georgian
  