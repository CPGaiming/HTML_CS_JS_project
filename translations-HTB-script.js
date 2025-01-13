// Create an object for the translation data
const translations = {
    "en": {
      "searchPlaceholder": "Search for products",
      "searchButton": "Search",
      "homeLink": "Home",
      "contactLink": "Contact",
      "infoLink": "Info",
      "howToBuyLink": "How to Buy",
      "deliveryLink": "Delivery Terms",
      "warrantyLink": "Warranty",
      "registrationLink": "Registration",
      "authorizationLink": "Authorization",
      "orderTitle": "Order Payment",
      "howToBuyTitle": "How to Buy?",
      "howToBuyText": "You can place orders on Myamazon without going to a bank branch or store. After selecting a product, you can use the following payment methods:",
      "paymentMethods": [
        "Payment with the courier",
        "Payment with VISA/MASTERCARD card",
        "TBC Bank online installment",
        "Bank of Georgia online installment",
        "Credo Bank online installment",
        "Crystal Bank online installment",
        "Space Neobank online installment"
      ],
      "orderProcessTitle": "How to place an order?",
      "orderProcessText": "There are several ways to place an order:",
      "orderMethods": [
        "Add the product to the cart and place an order from the cart",
        "Simple order (just with your name and surname)",
        "One-click purchase",
        "Use the 'Call Me' button",
        "Message through the site chat window",
        "Message through Facebook Messenger",
        "Call the customer service center"
      ],
      "orderConfirmationTitle": "What happens after confirming the order?",
      "orderConfirmationText": "After confirming the order, our operator will contact you to verify the information. Once confirmed, your order will be activated. (Note: The order will be activated automatically only if using automated payment methods such as VISA/MASTERCARD or bank installments.)",
      "deliveryTimeTitle": "When will I receive my order?",
      "deliveryTimeText": "Orders in Tbilisi are delivered within 48 hours after confirmation (unless otherwise notified). Orders in regions are delivered within 2-5 working days depending on the region and courier schedules.",
      "insuranceTitle": "Am I insured?",
      "insuranceText": "You are 100% insured that you will receive high-quality and safe products. If the product is damaged during delivery, it will be replaced with a new one. If a defect is found within one week of receiving the product, it will also be replaced with a new one. After one week, the standard warranty applies."
    },
    "ka": {
      "searchPlaceholder": "პროდუქციის ძებნა",
      "searchButton": "ძიება",
      "homeLink": "მთავარი",
      "contactLink": "კონტაქტი",
      "infoLink": "ძირითადი ინფორმაცია",
      "howToBuyLink": "როგორ შევიძინოთ",
      "deliveryLink": "მიწოდების პირობები",
      "warrantyLink": "გარანტია",
      "registrationLink": "რეგისტრაცია",
      "authorizationLink": "ავტორიზაცია",
      "orderTitle": "შეკვეთა ანგარიშსწორება",
      "howToBuyTitle": "როგორ შევიძინოთ?",
      "howToBuyText": "მაიამაზონზე ონლაინ შეკვეთების განხორციელება შეგიძლიათ, ბანკის ფილიალისა და მაღაზიაში მისვლის გარეშე. საიტზე განთავსებულ პროდუქციაზე მოქმედებს ადგილზე მიწოდების სერვისი საქართველოს მასშტაბით, პროდუქციის შერჩევის შემდეგ შეგიძლიათ გამოიყენოთ შემდეგი ტიპის გადახდის არხები:",
      "paymentMethods": [
        "გადახდა კურიერთან",
        "VISA/MASTERCARD ბარათით გადახდა",
        "თიბისი ბანკის ონლაინ განვადება",
        "საქართველოს ბანკის ონლაინ განვადება",
        "კრედო ბანკის ონლაინ განვადება",
        "კრისტალ ბანკის ონლაინ განვადება",
        "სფეის ნეობანკის ონლაინ განვადება"
      ],
      "orderProcessTitle": "როგორ უნდა გავაფორმო შეკვეთა?",
      "orderProcessText": "შეკვეთის გაფორმების რამოდენიმე გზა არსებობს:",
      "orderMethods": [
        "პროდუქტის კალათაში დამატება და კალათიდან შეკვეთის განხორციელება",
        "მარტივი შეკვეთა (მხოლოდ სახელითა და გვარით)",
        "1 წკაპით შეძენა",
        "„გადმომირეკე“ ღილაკის გამოყენება",
        "საიტის ჩატის ფანჯარაში მოწერა",
        "Facebook მესენჯერში მოწერა",
        "სატელეფონო ცენტრში დარეკვით"
      ],
      "orderConfirmationTitle": "რა ხდება შეკვეთის დაფიქსირების შემდეგ?",
      "orderConfirmationText": "შეკვეთის დაფიქსირების შემდეგ, თქვენს მიერ დაფიქსირებულ საკონტაქტო ტელეფონის ნომერზე დაგიკავშირდებათ ჩვენი ოპერატორი და კიდევ ერთხელ დააზუსტებს თქვენს მიერ შეყვანილი ინფორმაციის ავთენტურობას და დადასტურების შემდეგ გაგიაქტიურდებათ შეკვეთა (გაითვალისწინეთ, ოპერატორის დადასტურების გარეშე შეკვეთა აქტიურდება მხოლოდ ავტომატიზირებული გადახდის არხების გამოყენებისას: VISA/MASTERCARD ბარათით გადახდა, თიბისი ბანკის ონლაინ განვადება, საქართველოს ბანკის ონლაინ განვადება, კრისტალ ბანკის ონლაინ განვადება, სფეის ნეობანკის განვადება). ასევე აუცილებლად გაითვალისწინეთ, რომ თუ გადახდის არხში აირჩევთ „გადახდა მიტანისას“ მეთოდს, ოპერატორის მიერ ინფორმაციის დადასტურების გარეშე შეკვეთა არ გაგიაქტიურდებათ.",
      "deliveryTimeTitle": "რამდენ ხანში მივიღებ შეკვეთილ პროდუქციას?",
      "deliveryTimeText": "შეკვეთილი პროდუქცია თბილისში მოგეწოდებათ დადასტურებიდან მომდევნო 48 საათის განმავლობაში (გარკვეული გამონაკლისების გარდა, რომლის თაობაზეც ოპერატორი აუცილებლად გაგაფრთხილებთ), ხოლო რეგიონებში დადასტურებიდან 2-5 სამუშაო დღის განმავლობაში, დამოკიდებულია რეგიონზე და კვირის განმავლობაში დაგეგმილ საკურიერო რეისებზე (ზუსტი რეისი შეგიძლიათ დააზუსტოთ ოპერატორთან).",
      "insuranceTitle": "ვარ თუ არა დაზღვეული?",
      "insuranceText": "მაიამაზონის მთლიანი სტრუქტურა აგებულია სოციალურ პასუხიმსგობლობებზე, შესაბამისად შეკვეთის გაფორმებისას 100%-ით დაზღვეული ხართ, რომ მიიღებთ ხარისხიან და უვნებელ პროდუქციას. ასევე გაითვალისწინეთ, რომ თუ პროდუქცია დაზიანდა საწყობიდან თქვენს მისამართამდე მოწოდებისას, ნივთი შეიცვლება სრულიად ახალით. პროდუქტის მიღება-ჩაბარებიდან 1 კვირის განმავლობაში გამოვლენილი ქარხნული წუნის შემთხვევაშიც პროდუქცია იცვლება ახალით, 1 კვირის გასვლის შემდეგ კი მოქმედებს სტანდარტული საგარანტიო პირობები, რაც მოიაზრებს პროდუქციის შეკეთებას, ხოლო თუ პროდუქტის შეკეთება ვერ ხერხდება 45 დღის განმავლობაში, ამ შემთხვევაშიც პროდუქცია იცვლება ახალით, ან იმავე საფასე კატეგორიის სხვა პროდუქტით (თანხმდება მომხმარებელთან). დეტალური ინფორმაცია საგარანტიო პირობების შესახებ იხილეთ."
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
  