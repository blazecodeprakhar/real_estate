# कॉम्पिटिटर रिसर्च एवं वेबसाइट आर्किटेक्चर ड्राफ्ट
### (99acres, MagicBricks, Housing, HomeBazaar, Realty Assistant)
**विशेष फोकस:** नागपुर एवं महाराष्ट्र रियल एस्टेट मार्केट  
**टारगेट टेक स्टैक:** React, Next.js, Tailwind CSS, PostgreSQL / Supabase, Node.js

---

## 1. कॉम्पिटिटर प्रोफाइल एवं सर्विसेज तुलना (Competitor Breakdown)

| वेबसाइट | मॉडल (Business Model) | कोर सर्विसेज (Core Services) | लॉगिन सिस्टम (Auth & Roles) | टेक स्टैक संकेत (Detected Tech) |
| :--- | :--- | :--- | :--- | :--- |
| **99acres.com** | ओपन क्लासिफाइड मार्केटप्लेस + बिल्डर एडवरटाइजिंग | बाय/सेल/रेंट, बिल्डर प्रोजेक्ट शोकेस, ब्रोकर डायरेक्टरी, लोकैलिटी इनसाइट्स | मल्टी-रोल: बायर (फोन OTP/गूगल), ओनर, ब्रोकर, बिल्डर डेस्क | React, Node.js/Java, Elasticsearch, Cloud CDN |
| **MagicBricks.com** | क्लासिफाइड + प्रोपवर्गीकृत + होम लोन | प्रॉपर्टी डिस्कवरी, होम लोन सहायता, कानूनी सत्यापन (Legal Title), वैल्युएशन टूल (AVM) | बायर, सेलर, ब्रोकर अलग-अलग प्रोफाइल, लीड ट्रैकर | React, Custom backend, Relational DB, Redis |
| **Housing.com** | प्रोग्रामेटिक SEO आधारित टेक मार्केटप्लेस | 3D वर्चुअल टूर, वेरिफाइड लिस्टिंग्स, 'Housing Shorts', एग्रीमेंट ड्राफ्टिंग | बायर (OTP आधारित), पार्टनर 'Digislate' एजेंट पोर्टल | React, Next.js, AWS CloudFront + Lambda@Edge, Databricks AI |
| **HomeBazaar.com** | कंसल्टेंसी + डेवलपर डायरेक्ट सेल (0 ब्रोकरेज) | एंड-टू-एंड प्रॉपर्टी विज़िट, डेवलपर टाई-अप्स, कस्टमाइज्ड एडवाइजरी | बायर इंक्वायरी पोर्टल, पार्टनर बिल्डर पोर्टल (HouseBazaar) | Next.js, React, Cloudflare CDN, WordPress (Blogs) |
| **RealtyAssistant.in** | 360° एंड-टू-एंड प्रॉपर्टी मैनेजमेंट | इनवेस्टमेंट एडवाइजरी, NRI सर्विसेज, लीगल डोक्युमेंटेशन, पजेशन हैंडओवर | इंटरनल CRM / CD (कस्टमर डिलाइट) लॉगिन, क्लाइंट सपोर्ट पोर्टल | Nginx, Bootstrap, jQuery, Enterprise CRM |

---

## 2. ये वेबसाइट्स Google पर टॉप रैंक क्यों करती हैं? (SEO & GEO Strategy)

### A. प्रोग्रामेटिक एसईओ (Programmatic SEO - pSEO)
ये वेबसाइट्स हर शहर और इलाके के लिए स्वचालित रूप से हज़ारों लैंडिंग पेजेस बनाती हैं:
1. **कॉन्फ़िगरेशन + लोकेशन पेजेस:**
   - `[BHK / टाइप]` + `[प्रॉपर्टी प्रकार]` + `[इलाका]` + `[शहर]`
   - *उदाहरण:* "2 BHK Flats for Sale in Besa Nagpur", "Plots in Wardha Road Nagpur"
2. **बजट आधारित पेजेस:**
   - "Flats under 30 Lakhs in Nagpur", "Luxury Apartments in Dharampeth Nagpur"
3. **पजेशन स्टेटस पेजेस:**
   - "Ready to move flats in Manish Nagar", "New Launch Projects in Hingna Road"

### B. नागपुर एवं महाराष्ट्र के लिए हाई-वॉल्यूम कीवर्ड्स (Target Keywords)
- **प्राथमिक (Primary Intent):**
  - "Property in Nagpur", "Buy flat in Nagpur", "Real estate in Nagpur"
  - "Plots for sale in Nagpur", "Commercial property in Nagpur"
- **माइक्रो-मार्केट्स (Hyperlocal Keywords):**
  - "Wardha Road Nagpur plots" (MIHAN / Metro corridor impact)
  - "2 BHK flat in Besa Nagpur", "Flats in Manish Nagar Nagpur"
  - "Properties in Dharampeth Nagpur", "Apartments in Koradi Road"
- **विश्वास और लीगल कीवर्ड्स:**
  - "MahaRERA approved projects in Nagpur", "NMRDA approved plots in Nagpur"

### C. स्कीमा मार्कअप (JSON-LD Structured Data)
गूगल को सर्च रिजल्ट्स में रिच स्निपेट्स (स्टार रेटिंग, प्राइस, लोकेशन) दिखाने के लिए ये स्कीमा अनिवार्य हैं:
- `RealEstateListing` और `SingleFamilyResidence` / `Apartment`
- `AggregateRating` (यूजर रिव्यूज और रेटिंग्स)
- `BreadcrumbList` (`Home > Maharashtra > Nagpur > [Locality] > [Property]`)
- `FAQPage` स्कीमा (हर लोकैलिटी पेज पर अक्सर पूछे जाने वाले 5 सवाल और जवाब)

---

## 3. यूआई / यूएक्स (UI/UX) स्ट्रक्चर और लेआउट एनालिसिस

### A. होमपेज (Hero & Search Bar)
- **टैब्ड सर्च बॉक्स:** `Buy` | `Rent` | `Plots/Land` | `Commercial` टैब्स।
- **इंटेलिजेंट ऑटो-कम्प्लीट:** नागपुर के इलाकों (Besa, Manish Nagar, Wardha Road, Dharampeth) का तुरंत सजेशन।
- **क्विक फिल्टर्स:** बजट स्लाइडर, BHK टॉगल (1, 2, 3, 4+ BHK), रेडी-टू-मूव vs अंडर-कंस्ट्रक्शन।

### B. प्रॉपर्टी कार्ड (Listing Card Design)
- **साफ फोटो कैरोसेल:** पहली नज़र में 4-5 HD तस्वीरें + RERA वेरिफाइड बैज।
- **प्राइस और सुपर बिल्ट-अप एरिया:** साफ़ शब्दों में (₹ 45 Lakhs | 1050 sq.ft | ₹ 4,285/sq.ft)।
- **CTA बटन्स:** 
  1. *WhatsApp Connect* (सीधा वन-टैप चैट)
  2. *View Phone Number* (लीड कैप्चर पॉपअप)
  3. *Book Site Visit* (कैलेंडर स्लॉट)

---

## 4. लॉगिन एवं यूजर मैनेजमेंट आर्किटेक्चर (Multi-Role Auth)

1. **बायर / टेनेंट (ग्राहक):**
   - केवल फोन नंबर + OTP या 1-क्लिक गूगल साइन-इन (पासवर्ड का कोई झंझट नहीं)।
   - सेव की गई प्रॉपर्टीज (Shortlist), हाल ही में देखे गए घर, और इंक्वायरी हिस्ट्री।
2. **सेलर / प्रॉपर्टी ओनर:**
   - 3-स्टेप आसान प्रॉपर्टी पोस्टिंग विज़ार्ड (लोकेशन > डिटेल्स > फोटो अपलोड)।
   - लीगल स्टेटस टिक (MahaRERA / Sanction Letter)।
3. **एजेंट / बिल्डर (Partner Desk):**
   - मल्टी-प्रॉपर्टी मैनेजमेंट, लीड मैनेजमेंट डैशबोर्ड, कॉलिंग हिस्ट्री।
4. **एडमिन / मॉडरेटर:**
   - लिस्टिंग अप्रूवल सिस्टम, फेक लिस्टिंग्स और स्पैम डिटेक्शन, RERA नंबर वैलिडेशन।

---

## 5. अपनी वेबसाइट के लिए रिकमेंडेड टेक स्टैक (Tech Architecture)

- **फ्रंटएंड:** **React (Next.js 14/15 App Router)**
  - *फायदा:* Server-Side Rendering (SSR) जिससे गूगल का बोट तुरंत HTML पढ़ लेता है और रैंकिंग सबसे तेज होती है।
- **स्टाइलिंग:** **Tailwind CSS**
  - *फायदा:* अल्ट्रा-लाइटवेट, आधुनिक, 100% रिस्पॉन्सिव मोबाइल-फर्स्ट डिज़ाइन।
- **डेटाबेस:** **PostgreSQL (Supabase या Neon)** + **Prisma ORM**
  - *फायदा:* पोस्टजीआईएस (PostGIS) एक्सटेंशन के ज़रिये नागपुर के मैप पर रेडियस-सर्च (5 किमी के अंदर की प्रॉपर्टीज) बहुत फ़ास्ट काम करती है।
- **कैशिंग व सर्च:** **Redis** (सर्च स्पीड तेज रखने के लिए) और **Meilisearch / Elasticsearch**।
- **इमेज स्टोरेज व CDN:** **Cloudinary** या **AWS S3** (ऑटोमैटिक WebP कन्वर्शन और वॉटरमार्किंग)।
- **इंडेक्सिंग इंजन:** गूगल इंडेक्सिंग API ऑटोमेशन (नई प्रॉपर्टी लिस्ट होते ही 10 मिनट में गूगल पर इंडेक्स)।
