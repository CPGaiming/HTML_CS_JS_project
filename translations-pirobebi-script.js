// Create an object for the translation data
const translations = {
    "en": {
      "title": "Delivery Terms",
      "searchPlaceholder": "Search for products",
      "searchButton": "Search",
      "homeLink": "Home",
      "contactLink": "Contact",
      "infoLink": "General Information",
      "howToBuyLink": "How to Buy",
      "deliveryLink": "Delivery Terms",
      "warrantyLink": "Warranty",
      "registrationLink": "Registration",
      "authorizationLink": "Authorization",
      "deliveryConditionsTitle": "Delivery Conditions",
      "deliveryServiceDescription": "Our delivery service covers all of Georgia",
      "deliveryInTbilisiTitle": "In Tbilisi",
      "deliveryUnder50": "Delivery fee for products under 50 GEL is 5 GEL",
      "deliveryAbove50": "Delivery service for products above 50 GEL is FREE",
      "deliveryInRegionsTitle": "In the Regions",
      "standardTransportRatesTitle": "Standard transport rates for the regions",
      "weightUpTo5kg": "Products up to 5 kg - 10 GEL",
      "weightUpTo10kg": "Products up to 10 kg - 14 GEL",
      "weightUpTo20kg": "Products up to 20 kg - 22 GEL",
      "weightUpTo50kg": "Products up to 50 kg - 40 GEL",
      "weightUpTo100kg": "Products up to 100 kg - 60 GEL",
      "weightAbove100kg": "For products above 100 kg, contact the operator",
      "deliveryTimeDescription": "Delivery in Tbilisi takes up to 48 hours after order confirmation, and in the regions, it takes 2-5 working days",
      "deliveryCostDescription": "Delivery-related costs",
      "orderConfirmationLegal": "Orders confirmed via phone have the same legal value as those made online",
      "orderResponsibility": "Please ensure to place the order in a clear and sober state"
    },
    "ka": {
      "title": "მიწოდების პირობები",
      "searchPlaceholder": "პროდუქციის ძებნა",
      "searchButton": "ძებნა",
      "homeLink": "მთავარი",
      "contactLink": "კონტაქტი",
      "infoLink": "ძირითადი ინფორმაცია",
      "howToBuyLink": "როგორ შევიძინოთ",
      "deliveryLink": "მიწოდების პირობები",
      "warrantyLink": "გარანტია",
      "registrationLink": "რეგისტრაცია",
      "authorizationLink": "ავტორიზაცია",
      "deliveryConditionsTitle": "მიწოდების პირობები",
      "deliveryServiceDescription": "მაიამაზონის მიწოდების სერვისი ფარავს მთელ საქართველოს",
      "deliveryInTbilisiTitle": "თბილისში",
      "deliveryUnder50": "50-ლარამდე პროდუქტების მიწოდების საფასური 5 ლარია",
      "deliveryAbove50": "50-ლარს ზემოთ პროდუქტებზე მიწოდების სერვისი <b>უფასოა</b>",
      "deliveryInRegionsTitle": "რეგიონებში",
      "standardTransportRatesTitle": "რეგიონებში ტრანსპორტირების სტანდარტული ტარიფები",
      "weightUpTo5kg": "5 კილოგრამამდე პროდუქტები - 10 ლარი",
      "weightUpTo10kg": "10 კილოგრამამდე პროდუქტები - 14 ლარი",
      "weightUpTo20kg": "20 კილოგრამამდე პროდუქტები - 22 ლარი",
      "weightUpTo50kg": "50 კილოგრამამდე პროდუქტები - 40 ლარი",
      "weightUpTo100kg": "100 კილოგრამამდე პროდუქტები - 60 ლარი",
      "weightAbove100kg": "100 კილოგრამიდან ზემოთ შეათანხმეთ ოპერატორთან",
      "deliveryTimeDescription": "თბილისში მიწოდება ხორციელდება შეკვეთის დადასუტურების მომდევნო 48 საათის განმავლობაში",
      "deliveryCostDescription": "მიწოდებასთან დაკავშირებული ხარჯები",
      "orderConfirmationLegal": "ტელეფონით მიღებულ და დადასტურებულ შეკვეთას თანაბარი იურიდიული ძალა აქვს",
      "orderResponsibility": "გთხოვთ გაითვალისწინოთ, რომ თითოეული შეკვეთის მომარაგებასა და მოწოდებაზე იხარჯება ძალიან დიდი რესურსი"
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
  