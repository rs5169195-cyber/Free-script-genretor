FREE SCRIPT GENERATOR — SETUP GUIDE

यह प्रोजेक्ट क्या करता है?
- आपके डेमो जैसा डार्क प्रीमियम पेज।
- लिंक पेस्ट करने का बॉक्स, Generate Script और नीचे Copy वाला स्क्रिप्ट बॉक्स।
- इस शुरुआती संस्करण में सार्वजनिक YouTube वीडियो की उपलब्ध captions/transcript निकाली जाती है।
- Instagram, Facebook, और हर तरह के वीडियो लिंक अभी सपोर्ट नहीं होते।
- अगर वीडियो में captions उपलब्ध नहीं हैं या YouTube transcript access रोकता है, तो स्क्रिप्ट नहीं निकलेगी।

लोकल कंप्यूटर पर चलाने के लिए:
1. Node.js LTS इंस्टॉल करें: https://nodejs.org/
2. इस फोल्डर को कंप्यूटर पर extract करें।
3. इस फोल्डर में Terminal / Command Prompt खोलें।
4. चलाएँ: npm install
5. फिर चलाएँ: npm start
6. ब्राउज़र में खोलें: http://localhost:3000

Public वेबसाइट बनाने के लिए:
1. GitHub पर अपना अकाउंट बनाकर इस प्रोजेक्ट की सभी फाइलें एक नए repository में upload करें।
2. Render.com पर अकाउंट बनाएं और New > Web Service चुनें।
3. GitHub repository connect करें।
4. Build Command: npm install
5. Start Command: npm start
6. Deploy करें। Render द्वारा दिया गया public URL आपकी वेबसाइट का लिंक होगा।

ध्यान दें:
- Free hosting providers की free tier और sleep/usage limits बदल सकती हैं।
- सार्वजनिक URL मिलने का अर्थ यह नहीं कि हर प्लेटफॉर्म का वीडियो transcript निकलेगा।
- YouTube/Instagram की शर्तों, कॉपीराइट और privacy का पालन करें। केवल ऐसे वीडियो इस्तेमाल करें जिनका उपयोग करने की अनुमति हो।
- यह starter project है; production में rate limiting, abuse protection, privacy notice और error monitoring जोड़ना उचित होगा।
- इस प्रोजेक्ट में कोई paid API key शामिल नहीं है।
