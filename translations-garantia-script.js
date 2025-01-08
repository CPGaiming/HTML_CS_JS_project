// Create an object for the translation data
const translations = {
    "en": {
      "homeLink": "Home",
      "contactLink": "Contact",
      "infoLink": "Info",
      "howToBuyLink": "How to Buy",
      "deliveryLink": "Delivery Terms",
      "warrantyLink": "Warranty", 
      "registrationLink": "Registration",
      "authorizationLink": "Authorization",
      "garantiaTitle": "Warranty, Exchange, and Return",
      "garantiaText1": "When purchasing an item from the electronics category, its serial number is linked to the user's invoice and electronically registered. If requested, a printed warranty voucher can be provided, though primarily we use electronic vouchers.",
      "garantiaText2": "Commercial Warranty: A commercial warranty refers to additional obligations made by the seller or manufacturer, beyond the legal warranty, such as replacing, repairing, or servicing the product free of charge.",
      "garantiaCommercialWarranty": "Commercial Warranty",
      "garantiaCommercialWarrantyText": "A commercial warranty does not limit the consumer's legal rights.",
      "garantiaServiceConditions": "Warranty conditions (duration, territory of action, expiration period, name and address of the seller) are individual for each product, and consumers are informed individually.",
      "garantiaReturnExchange": "Product Return and Exchange",
      "garantiaReturnExchangeText": "Consumers have the right to return the product within 14 calendar days from the date of receiving it.",
      "garantiaProductNotCovered": "The product is not covered under warranty if:",
      "garantiaProductNotCoveredList": [
        "The warranty period has expired.",
        "The serial number does not match the purchased product.",
        "The product has suffered damage from mechanical, thermal, or water-related issues.",
        "The product is missing essential components (e.g., essential parts of the product, excluding instructions, boxes, etc.).",
        "The product has been damaged due to improper usage."
      ],
      "garantiaLegalRights": "According to Georgian law, consumers have legal rights to claim warranty services for products within two years of receiving the item.",
      "garantiaReturnProcess": "Return Process",
      "garantiaReturnProcessText": "Consumers must return the product within 14 calendar days from receiving it. After this period, the return right is lost."
    },
    "ka": {
      "homeLink": "მთავარი",
      "contactLink": "კონტაქტი",
      "infoLink": "ძირითადი ინფორმაცია",
      "howToBuyLink": "როგორ შევიძინოთ",
      "deliveryLink": "მიწოდების პირობები",
      "warrantyLink": "გარანტია",
      "registrationLink": "რეგისტრაცია",
      "authorizationLink": "ავტორიზაცია",
      "garantiaTitle": "გარანტია, შეცვლა და უკან დაბრუნება",
      "garantiaText1": "ტექნიკის კატეგორიიდან ნივთის შეძენისას, მისი სერიული ნომერი ებმება მომხმარებლის ინვოისს და ავღრიცხავთ ელექტრონულად. მოთხოვნის შემთხვევაში შესაძლებელია საგარანტიო ტალონის ბეჭდური სახით მიწოდება, თუმცა ძირითადად ვიყენებთ ელექტრონულ ტალონებს.",
      "garantiaText2": "კომერციული გარანტია: კომერციული გარანტია გულისხმობს, მოვაჭრის ან მწარმოებლის მიერ, კანონისმიერი გარანტიის გარდა, დამატებით და უსასყიდლოდ ნაკისრი ვალდებულებებს.",
      "garantiaCommercialWarranty": "კომერციული გარანტია",
      "garantiaCommercialWarrantyText": "კომერციული გარანტია არ ზღუდავს მომხმარებლის კანონისმიერ უფლებებს.",
      "garantiaServiceConditions": "კომერციული გარანტიის პირობები (ხანგრძლივობა, მოქმედების ტერიტორია, მოთხოვნის ხანდაზმულობის ვადა, მოვაჭრის სახელი და მისამართი) თითოეულ საქონელზე ინდივიდუალურია.",
      "garantiaReturnExchange": "პროდუქტის უკან დაბრუნება და შეცვლა",
      "garantiaReturnExchangeText": "მომხმარებლებს უფლება აქვთ, დაბრუნების მოთხოვნა დააფიქსირონ შეძენის შემდეგ 14 კალენდარული დღის განმავლობაში.",
      "garantiaProductNotCovered": "ნივთი არ ექვემდებარება საგარანტიო მომსახურებას, თუ:",
      "garantiaProductNotCoveredList": [
        "გასულია საგარანტიო ვადა.",
        "სერიული ნომერი არ ემთხვევა მომხმარებლის მიერ შეძენილ პროდუქტს.",
        "ნივთს აღენიშნება მექანიკური, თერმული ან წყლის მიერ მექანიზმში შეღწევისაგან გამოწვეული დაზიანება.",
        "პროდუქტის კომპლექტაცია არ არის წარმოდგენილი სრულყოფილად.",
        "ნივთი დაზიანდა არასწორი ექსპლუატაციის გამო."
      ],
      "garantiaLegalRights": "საქართველოს კანონით, მომხმარებელს უფლება აქვს ისარგებლოს კანონისმიერი გარანტიით 2 წლის განმავლობაში.",
      "garantiaReturnProcess": "დაბრუნების პროცესი",
      "garantiaReturnProcessText": "მომხმარებელს უფლება აქვს დაბრუნების მოთხოვნა გააფორმოს 14 კალენდარული დღის განმავლობაში."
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
  