export const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyc-y9BqLOZ_rV9PgnlxuaYrgHVsW_FfA-amT240nTmL4BGQ5cRogXvikK1W28KR42rTQ/exec";
export const CACHE_KEY = "edcu-directory-data-v1";

export interface EdcuLiveRecord {
  id: string;
  district: string;
  districtEn: string;
  slug: string;
  province: string;
  provinceEn: string;
  location: string;
  officePhone: string;
  website: string;
  officeEmail: string;
  map: string;
  facebook: string;
  headName: string;
  capital: boolean;
  headPhone: string;
  headEmail: string;
}

export const DISTRICT_SLUGS: Record<string, string> = {
  "ताप्लेजुङ": "taplejung", "पाँचथर": "panchthar", "इलाम": "ilam", "झापा": "jhapa", "मोरङ": "morang", "सुनसरी": "sunsari", "धनकुटा": "dhankuta", "तेह्रथुम": "terhathum", "संखुवासभा": "sankhuwasabha", "भोजपुर": "bhojpur", "सोलुखुम्बु": "solukhumbu", "खोटाङ": "khotang", "ओखलढुङ्गा": "okhaldhunga", "उदयपुर": "udayapur",
  "सप्तरी": "saptari", "सिरहा": "siraha", "धनुषा": "dhanusha", "महोत्तरी": "mahottari", "सर्लाही": "sarlahi", "रौतहट": "rautahat", "बारा": "bara", "पर्सा": "parsa",
  "दोलखा": "dolakha", "सिन्धुपाल्चोक": "sindhupalchok", "रसुवा": "rasuwa", "धादिङ": "dhading", "नुवाकोट": "nuwakot", "काठमाडौं": "kathmandu", "काठमाडौँ": "kathmandu", "भक्तपुर": "bhaktapur", "ललितपुर": "lalitpur", "काभ्रेपलाञ्चोक": "kavrepalanchok", "काभ्रे": "kavrepalanchok", "रामेछाप": "ramechhap", "सिन्धुली": "sindhuli", "मकवानपुर": "makwanpur", "चितवन": "chitwan",
  "गोरखा": "gorkha", "मनाङ": "manang", "मुस्ताङ": "mustang", "म्याग्दी": "myagdi", "कास्की": "kaski", "लमजुङ": "lamjung", "तनहुँ": "tanahun", "नवलपुर": "nawalpur", "नवलपरासी (बर्दघाट सुस्ता पूर्व)": "nawalpur", "स्याङ्जा": "syangja", "पर्वत": "parbat", "बागलुङ": "baglung",
  "रुकुम (पूर्वी भाग)": "rukum-east", "पूर्वी रुकुम": "rukum-east", "रोल्पा": "rolpa", "प्युठान": "pyuthan", "गुल्मी": "gulmi", "अर्घाखाँची": "arghakhanchi", "पाल्पा": "palpa", "नवलपरासी (बर्दघाट सुस्ता पश्चिम)": "nawalparasi-west", "पश्चिम नवलपरासी": "nawalparasi-west", "रुपन्देही": "rupandehi", "कपिलवस्तु": "kapilvastu", "दाङ": "dang", "बाँके": "banke", "बर्दिया": "bardiya",
  "रुकुम (पश्चिम)": "rukum-west", "पश्चिम रुकुम": "rukum-west", "सल्यान": "salyan", "डोल्पा": "dolpa", "हुम्ला": "humla", "जुम्ला": "jumla", "कालिकोट": "kalikot", "मुगु": "mugu", "सुर्खेत": "surkhet", "दैलेख": "dailekh", "जाजरकोट": "jajarkot",
  "बाजुरा": "bajura", "बझाङ": "bajhang", "दार्चुला": "darchula", "बैतडी": "baitadi", "डडेल्धुरा": "dadeldhura", "डोटी": "doti", "अछाम": "achham", "कैलाली": "kailali", "कञ्चनपुर": "kanchanpur"
};

export const PROVINCE_EN_MAP: Record<string, string> = {
  "कोशी": "Koshi Province",
  "मधेश": "Madhesh Province",
  "मधेस": "Madhesh Province",
  "बागमती": "Bagmati Province",
  "गण्डकी": "Gandaki Province",
  "लुम्बिनी": "Lumbini Province",
  "कर्णाली": "Karnali Province",
  "सुदूरपश्चिम": "Sudurpashchim Province"
};

export const DISTRICT_EN_MAP: Record<string, string> = {
  "ताप्लेजुङ": "Taplejung", "पाँचथर": "Panchthar", "इलाम": "Ilam", "झापा": "Jhapa", "मोरङ": "Morang", "सुनसरी": "Sunsari", "धनकुटा": "Dhankuta", "तेह्रथुम": "Terhathum", "संखुवासभा": "Sankhuwasabha", "भोजपुर": "Bhojpur", "सोलुखुम्बु": "Solukhumbu", "खोटाङ": "Khotang", "ओखलढुङ्गा": "Okhaldhunga", "उदयपुर": "Udayapur",
  "सप्तरी": "Saptari", "सिरहा": "Siraha", "धनुषा": "Dhanusha", "महोत्तरी": "Mahottari", "सर्लाही": "Sarlahi", "रौतहट": "Rautahat", "बारा": "Bara", "पर्सा": "Parsa",
  "दोलखा": "Dolakha", "सिन्धुपाल्चोक": "Sindhupalchok", "रसुवा": "Rasuwa", "धादिङ": "Dhading", "नुवाकोट": "Nuwakot", "काठमाडौं": "Kathmandu", "काठमाडौँ": "Kathmandu", "भक्तपुर": "Bhaktapur", "ललितपुर": "Lalitpur", "काभ्रेपलाञ्चोक": "Kavrepalanchok", "रामेछाप": "Ramechhap", "सिन्धुली": "Sindhuli", "मकवानपुर": "Makwanpur", "चितवन": "Chitwan",
  "गोरखा": "Gorkha", "मनाङ": "Manang", "मुस्ताङ": "Mustang", "म्याग्दी": "Myagdi", "कास्की": "Kaski", "लमजुङ": "Lamjung", "तनहुँ": "Tanahun", "नवलपुर": "Nawalpur", "स्याङ्जा": "Syangja", "पर्वत": "Parbat", "बागलुङ": "Baglung",
  "रुकुम (पूर्वी भाग)": "Rukum East", "पूर्वी रुकुम": "Rukum East", "रोल्पा": "Rolpa", "प्युठान": "Pyuthan", "गुल्मी": "Gulmi", "अर्घाखाँची": "Arghakhanchi", "पाल्पा": "Palpa", "पश्चिम नवलपरासी": "Nawalparasi West", "नवलपरासी (बर्दघाट सुस्ता पश्चिम)": "Nawalparasi West", "रुपन्देही": "Rupandehi", "कपिलवस्तु": "Kapilvastu", "दाङ": "Dang", "बाँके": "Banke", "बर्दिया": "Bardiya",
  "रुकुम (पश्चिम)": "Rukum West", "पश्चिम रुकुम": "Rukum West", "सल्यान": "Salyan", "डोल्पा": "Dolpa", "हुम्ला": "Humla", "जुम्ला": "Jumla", "कालिकोट": "Kalikot", "मुगु": "Mugu", "सुर्खेत": "Surkhet", "दैलेख": "Dailekh", "जाजरकोट": "Jajarkot",
  "बाजुरा": "Bajura", "बझाङ": "Bajhang", "दार्चुला": "Darchula", "बैतडी": "Baitadi", "डडेल्धुरा": "Dadeldhura", "डोटी": "Doti", "अछाम": "Achham", "कैलाली": "Kailali", "कञ्चनपुर": "Kanchanpur"
};

export const cleanText = (val: any): string => String(val ?? "").trim();

export const isContactAvailable = (val: any): boolean => {
  const normalized = cleanText(val).toLowerCase();
  return normalized !== "" && !["n/a", "na", "null", "undefined", "उपलब्ध छैन"].includes(normalized);
};

export const nepaliDigitsToAscii = (val: string): string => {
  return cleanText(val).replace(/[०-९]/g, (digit) => "०१२३४५६७८९".indexOf(digit).toString());
};

export const getDialablePhone = (val: string): string => {
  return nepaliDigitsToAscii(val).replace(/[^\d+]/g, "");
};

export const getValidWebUrl = (val: string): string => {
  if (!isContactAvailable(val)) return "";
  try {
    const url = new URL(cleanText(val));
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
};

export const getDistrictSlug = (district: string): string => {
  const d = cleanText(district);
  return DISTRICT_SLUGS[d] || encodeURIComponent(d.toLowerCase());
};

export const mapSheetRow = (row: any[]): EdcuLiveRecord => {
  const district = cleanText(row[0]);
  const slug = getDistrictSlug(district);
  const province = cleanText(row[1]);
  return {
    id: `edcu-${slug}`,
    district,
    districtEn: DISTRICT_EN_MAP[district] || district,
    slug,
    province,
    provinceEn: PROVINCE_EN_MAP[province] || `${province} Province`,
    location: cleanText(row[2]),
    officePhone: cleanText(row[3]),
    website: cleanText(row[4]),
    officeEmail: cleanText(row[5]),
    map: cleanText(row[6]),
    facebook: cleanText(row[7]),
    headName: cleanText(row[8]),
    capital: row[9] === true || cleanText(row[9]).toUpperCase() === "TRUE",
    headPhone: cleanText(row[10]),
    headEmail: cleanText(row[11])
  };
};

export const SEED_SHEET_ROWS: any[][] = [
  [
    "जिल्ला",
    "प्रदेश",
    "ठेगाना",
    "फोन नम्बर",
    "वेबसाइट",
    "इमेल",
    "गुगल म्याप",
    "फेसबुक लिंक",
    "इकाइ प्रमुख",
    "राजधानी",
    "इकाइ प्रमुखको फोन नम्बर",
    "इकाइ प्रमुखको इमेल"
  ],
  [
    "ताप्लेजुङ",
    "कोशी",
    "फुङलिङ",
    "०२४-४६०१२५",
    "https://taplejung.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/p/%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%A4%E0%A4%A5%E0%A4%BE-%E0%A4%B8%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%B5%E0%A4%AF-%E0%A4%87%E0%A4%95%E0%A4%BE%E0%A4%87-%E0%A4%A4%E0%A4%BE%E0%A4%AA%E0%A5%8D%E0%A4%B2%E0%A5%87%E0%A4%9C%E0%A5%81%E0%A4%99-100069143681746/",
    "योगेश्वर भट्टराई",
    false,
    "९८४२६६०२९५",
    "yogeshwarb428@gmail.com"
  ],
  [
    "पाँचथर",
    "कोशी",
    "फिदिम",
    "०२४-५२०१३३",
    "https://panchthar.edcu.gov.np",
    "panchthardeo@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.panchthar/",
    "अभिकाप्रसाद खनाल",
    false,
    "९८५२६५०१११",
    ""
  ],
  [
    "इलाम",
    "कोशी",
    "इलाम",
    "०२७-५२००३२",
    "https://ilam.edcu.gov.np",
    " deoillam@gmail.com",
    "n/a",
    "https://www.facebook.com/ilamdeo/",
    "रेविका अमात्य",
    false,
    "९८४१३६२०३१",
    "rebikaamatya50@gmail.com"
  ],
  [
    "झापा",
    "कोशी",
    "भद्रपुर",
    "०२३-४५२०९३",
    "https://jhapa.edcu.gov.np",
    "jhapadeo@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.jhapa/",
    "कुमार बस्नेत",
    false,
    "९८४३३५७८७७",
    ""
  ],
  [
    "मोरङ",
    "कोशी",
    "विराटनगर",
    "०२१-५२०१६३",
    "https://morang.edcu.gov.np",
    "edcumorang@gmail.com",
    "n/a",
    "https://www.facebook.com/p/EDCU-Morang-100064165988549/",
    "शालिग्राम दाहाल",
    true,
    "९८४२०६९१५३",
    "dahalshaligram3@gmail.com"
  ],
  [
    "सुनसरी",
    "कोशी",
    "इनरुवा",
    "०२५-५६०१३१",
    "https://sunsari.edcu.gov.np",
    "deosunsari@gmail.com",
    "n/a",
    "https://www.facebook.com/deo.sunsari/",
    "देवेन्द्र बहादुर मल्ल",
    false,
    "९८५२०५५५५५",
    "malladevendra123@gmail.com"
  ],
  [
    "धनकुटा",
    "कोशी",
    "धनकुटा",
    "०२६-५२०१२५",
    "https://dhankuta.edcu.gov.np",
    "deodhankuta@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.dhankuta/",
    "इन्दिरा खड्का (बुढाथोकी)",
    false,
    "९८४३२२८३३१",
    "indirabc321@gmail.com"
  ],
  [
    "तेह्रथुम",
    "कोशी",
    "म्याङलुङ",
    "०२६-४६०१०५",
    "https://terhathum.edcu.gov.np",
    "terhathumdeo@gmail.com",
    "n/a",
    "https://www.facebook.com/terhathumdeo/",
    "युगमणि सेवेहाङ",
    false,
    "९८४२७७७०००",
    ""
  ],
  [
    "भोजपुर",
    "कोशी",
    "भोजपुर",
    "०२९-४२०१२५",
    "https://bhojpur.edcu.gov.np",
    "deobhojpur@gmail.com",
    "n/a",
    "https://www.facebook.com/p/%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%A4%E0%A4%A5%E0%A4%BE-%E0%A4%B8%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%B5%E0%A4%AF-%E0%A4%87%E0%A4%95%E0%A4%BE%E0%A4%87-%E0%A4%AD%E0%A5%8B%E0%A4%9C%E0%A4%AA%E0%A5%81%E0%A4%B0-61557227951040/",
    "निवास न्यौपाने",
    false,
    "९८४३७७५४६६",
    ""
  ],
  [
    "संखुवासभा",
    "कोशी",
    "खाँदबारी",
    "०२९-५६२१०५",
    "https://sankhuwasabha.edcu.gov.np",
    "deosankhuwasabha@gmail.com",
    "n/a",
    "https://www.facebook.com/people/Edcu-Sankhuwasabha/100040261044227/",
    "गोपालमान भण्डारी",
    false,
    "९८४२१०७९७२",
    "gopalbhandari555@gmail.com"
  ],
  [
    "सोलुखुम्बु",
    "कोशी",
    "सल्लेरी",
    "०३८-५२०३५८",
    "https://solukhumbu.edcu.gov.np",
    "deosolu@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.solukhumbu.1/",
    "पुण्यराज डंगोल",
    false,
    "९८४७२१३१३९",
    "punyarajdangol@gmail.com"
  ],
  [
    "खोटाङ",
    "कोशी",
    "दिक्तेल",
    "०३६-५२०१२५",
    "https://khotang.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "तीर्थबहादुर वि.क.",
    false,
    "९८४२५९९९३३",
    "tirtha.deo1@gmail.com"
  ],
  [
    "ओखलढुङ्गा",
    "कोशी",
    "ओखलढुङ्गा",
    "०३७-५२०१०५",
    "https://okhaldhunga.edcu.gov.np",
    "deookhal@gmail.com",
    "n/a",
    "https://www.facebook.com/deo.okhaldhunga/",
    "सुरेश ढकाल",
    false,
    "९८४१७६३०६१",
    "Dhakalsuresh71@gmail.com"
  ],
  [
    "उदयपुर",
    "कोशी",
    "गाईघाट",
    "०३५-४२२१०७",
    "https://udayapur.edcu.gov.np",
    "udaypurdeo@gmail.com",
    "n/a",
    "https://www.facebook.com/edu.udayapur/",
    "भवानी प्रसाद कट्टेल",
    false,
    "९८५११०२५४५",
    "bhawani.attel2052@gmail.com"
  ],
  [
    "सप्तरी",
    "मधेश",
    "राजविराज",
    "०३१-५२०058",
    "https://saptari.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu.saptari/",
    "शशि कुमार यादव",
    false,
    "९८५४०२५१०८",
    "skydeo33@gmail.com"
  ],
  [
    "सिरहा",
    "मधेश",
    "सिरहा",
    "०३३-५२०१२५",
    "https://siraha.edcu.gov.np",
    "deosiraha@gmail.com",
    "n/a",
    "https://www.facebook.com/p/%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%A4%E0%A4%A5%E0%A4%BE-%E0%A4%B8%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%B5%E0%A4%AF-%E0%A4%87%E0%A4%95%E0%A4%BE%E0%A4%87-%E0%A4%B8%E0%A4%BF%E0%A4%B0%E0%A4%B9%E0%A4%BE-100071820111352/",
    "तेज बहादुर खनाल",
    false,
    "९८४७३८०८८१",
    ""
  ],
  [
    "धनुषा",
    "मधेश",
    "जनकपुर",
    "०४१-426343",
    "https://dhanusha.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu9854029500/",
    "प्रताप सिंह धामी",
    true,
    "९८४८२५४८०५",
    "pratapdhami37@gmail.com"
  ],
  [
    "महोत्तरी",
    "मधेश",
    "जलेश्वर",
    "०४४-५२००५९",
    "https://mahottari.edcu.gov.np",
    "deomahottari2014@gmail.com",
    "n/a",
    "https://www.facebook.com/mahottari.edcu",
    "बरुण कुमार चौधरी",
    false,
    "९८४८०३०३१५",
    "chaudharybarun7@gmail.com"
  ],
  [
    "सर्लाही",
    "मधेश",
    "मलंगवा",
    "०४६-५२०११५",
    "https://sarlahi.edcu.gov.np",
    "deosarlahi19@gmail.com",
    "n/a",
    "https://www.facebook.com/edcusarlahi/",
    "रामवृक्ष महतो",
    false,
    "९८६९९९७८४३",
    ""
  ],
  [
    "रौतहट",
    "मधेश",
    "गौर",
    "०५५-५२०१२५",
    "https://rautahat.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu.rautahat/",
    "नन्दकिशोर गुप्ता",
    false,
    "९८५५०४०६५४",
    "nk.gupta220@gmail.com"
  ],
  [
    "बारा",
    "मधेश",
    "कलैया",
    "०५३-५२०१२५",
    "https://bara.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu.kalaiya",
    "अशोक कुमार रौनियार",
    false,
    "९८५५०२३४७७",
    "ashokrauniyar209@gmail.com"
  ],
  [
    "पर्सा",
    "मधेश",
    "वीरगंज",
    "०५१-५२०१२५",
    "https://parsa.edcu.gov.np",
    "edcuparsa2019@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.parsa/",
    "मोती प्रसाद भट्टराई",
    false,
    "९८४२९४८२३४",
    "bhattaraimp2@gmail.com"
  ],
  [
    "दोलखा",
    "बागमती",
    "चरीकोट",
    "०४९-४२११०५",
    "https://dolakha.edcu.gov.np",
    "edcudolakha054@gmail.com",
    "n/a",
    "https://www.facebook.com/p/EDCU-Dolakha-61568927715373/",
    "भारत बहादुर भट्टराई",
    false,
    "९८४४४७१५४४",
    "bhattarai.bhrt@gmail.com"
  ],
  [
    "रामेछाप",
    "बागमती",
    "मन्थली",
    "०४८-५४०१३४",
    "https://ramechhap.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu.ramechhap.2025/",
    "नेत्रप्रसाद गजुरेल",
    false,
    "९८५४०४३१३७",
    "netrapgajurel@gmail.com"
  ],
  [
    "सिन्धुली",
    "बागमती",
    "सिन्धुली",
    "०४७-५२०१७५",
    "https://sindhuli.edcu.gov.np",
    "edcusindhuli2075@gmail.com",
    "n/a",
    "https://www.facebook.com/p/EDCU-Sindhuli-100076647181216/",
    "दिनेशप्रसाद देवकोटा",
    false,
    "९८५१०३३३६३",
    "devkotadinesh52@gmail.com"
  ],
  [
    "काभ्रेपलाञ्चोक",
    "बागमती",
    "धुलिखेल",
    "०११-४९०११७",
    "https://kavrepalanchok.edcu.gov.np",
    "edcukavre@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.kavre/",
    "सविता दंगाल (गौतम)",
    false,
    "९८५१६६६७७६",
    "sabitadangal@yahoo.com"
  ],
  [
    "सिन्धुपाल्चोक",
    "बागमती",
    "चौतारा",
    "०११-६२०११७",
    "https://sindhupalchok.edcu.gov.np",
    "edcusindhupalchok2017@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.sindhupalchok.7/",
    "बैकुण्ठ सुवेदी",
    false,
    "९८५१००८५९०",
    "baikuntha.subedi1970@gmail.com"
  ],
  [
    "रसुवा",
    "बागमती",
    "धुन्चे",
    "०१०-५४०१५७",
    "https://rasuwa.edcu.gov.np",
    "deorasuwa@gmail.com",
    "n/a",
    "https://www.facebook.com/Edcurasuwa/",
    "दुर्गाप्रसाद सिलवाल",
    false,
    "९८४७६७०३१५",
    "dipeshsilawal@gmail.com"
  ],
  [
    "नुवाकोट",
    "बागमती",
    "विदुर",
    "०१०-५६००५७",
    "https://nuwakot.edcu.gov.np",
    "deonuwakot25@gmail.com",
    "n/a",
    "https://www.facebook.com/p/%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%A4%E0%A4%A5%E0%A4%BE-%E0%A4%B8%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%B5%E0%A4%AF-%E0%A4%87%E0%A4%95%E0%A4%BE%E0%A4%87-%E0%A4%A8%E0%A5%81%E0%A4%B5%E0%A4%BE%E0%A4%95%E0%A5%8B%E0%A4%9F-100066225265993/",
    "रामप्रसाद अधिकारी",
    false,
    "९८४००७४९९९",
    ""
  ],
  [
    "धादिङ",
    "बागमती",
    "धादिङबेसी",
    "०१०-५२०१२४",
    "https://dhading.edcu.gov.np",
    "dhadingdeo22@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.dhading.2025/",
    "कृष्ण कुमार श्रेष्ठ",
    false,
    "९८५११५२३५४",
    ""
  ],
  [
    "काठमाडौं",
    "बागमती",
    "ताहाचल",
    "०१-४२७१७३७",
    "https://kathmandu.edcu.gov.np",
    "kathmandu.edcu@gmail.com",
    "n/a",
    "https://fb.com/edcukathmandu",
    "सुरेशकुमार जोशी",
    false,
    "९८४९३५५५१५",
    "joshi511@yahoo.com"
  ],
  [
    "भक्तपुर",
    "बागमती",
    "सानोठिमी",
    "०१६-६१००४६",
    "https://bhaktapur.edcu.gov.np",
    "deobhaktpur66@gmail.com",
    "n/a",
    "https://www.facebook.com/bhaktapur.edcu",
    "सरितादेवी शर्मा",
    false,
    "९८४९०२५९३३",
    "gautamsarita2041@gmail.com"
  ],
  [
    "ललितपुर",
    "बागमती",
    "पुल्चोक",
    "०१-६६३१०७५",
    "https://lalitpur.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu.lalitpur/",
    "चेत कुमार पोखरेल",
    false,
    "९८४९३१८५०६",
    "pokhrelck@gmail.com"
  ],
  [
    "मकवानपुर",
    "बागमती",
    "हेटौंडा",
    "०५७-५२०१२५",
    "https://makwanpur.edcu.gov.np",
    "deomakawanpur57@gmail.com",
    "n/a",
    "https://www.facebook.com/deomakawanpur.hetauda/",
    "सुदिप गिरी",
    true,
    "९८६६६२२७४८",
    ""
  ],
  [
    "चितवन",
    "बागमती",
    "भरतपुर",
    "०५६-५९४१५१",
    "https://chitwan.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/photo/?fbid=25222211947480768&set=a.117109488417694",
    "कृष्ण प्रसाद पौडेल",
    false,
    "९८५४०४६६३७",
    "poudelkrishna86@yahoo.com"
  ],
  [
    "गोरखा",
    "गण्डकी",
    "गोरखा",
    "०६४-४२०१०५",
    "https://gorkha.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu.gorkha.2025/",
    "विश्वप्रकाश रेग्मी",
    false,
    "९८५६०७०३३३",
    "regmibishwa070@gmail.com"
  ],
  [
    "लमजुङ",
    "गण्डकी",
    "बेसीशहर",
    "०६६-५२०४३०",
    "https://lamjung.edcu.gov.np",
    "edculamjung@gmail.com",
    "n/a",
    "https://www.facebook.com/p/%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%A4%E0%A4%A5%E0%A4%BE-%E0%A4%B8%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%B5%E0%A4%AF-%E0%A4%87%E0%A4%95%E0%A4%BE%E0%A4%87-%E0%A4%B2%E0%A4%AE%E0%A4%9C%E0%A5%81%E0%A4%99-61571967862804/",
    "विरेन्द्र जंग थापा",
    false,
    "९८५१५७७५३६",
    "birendra876@gmail.com"
  ],
  [
    "कास्की",
    "गण्डकी",
    "पोखरा",
    "०६१-५२०१२५",
    "https://kaski.edcu.gov.np",
    "kaski.edcu@gmail.com",
    "n/a",
    "https://www.facebook.com/edcukaskinepal",
    "लोकनाथ आचार्य",
    true,
    "९८५६००२५३३",
    "acharyalok2029@gmail.com"
  ],
  [
    "तनहुँ",
    "गण्डकी",
    "दमौली",
    "०६५-५६३६२१",
    "https://tanahu.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/p/%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%A4%E0%A4%A5%E0%A4%BE-%E0%A4%B8%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%B5%E0%A4%AF-%E0%A4%87%E0%A4%95%E0%A4%BE%E0%A4%88-%E0%A4%A4%E0%A4%A8%E0%A4%B9%E0%A5%81%E0%A4%81-100088150098926/",
    "कृष्ण प्रसाद श्रेष्ठ",
    false,
    "९८६१९८०७०७",
    "krishna05.ks@gmail.com"
  ],
  [
    "स्याङ्जा",
    "गण्डकी",
    "स्याङ्जा",
    "०६३-४२४४०५",
    "https://syangja.edcu.gov.np",
    "deosyangja@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.syangja.2025",
    "विश्वराज आचार्य",
    false,
    "९८५६०६१०९१",
    "bishorajach@gmail.com"
  ],
  [
    "पर्वत",
    "गण्डकी",
    "कुश्मा",
    "०६७-४२०१०५",
    "https://parbat.edcu.gov.np",
    "edcuparbat@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.parbat/",
    "मतिलाल चपाई",
    false,
    "९८५६०१९२८५",
    ""
  ],
  [
    "बागलुङ",
    "गण्डकी",
    "बागलुङ",
    "०६८-५२०१०५",
    "https://baglung.edcu.gov.np",
    "edcubaglung@gmail.com",
    "n/a",
    "https://www.facebook.com/p/Edcu-Baglung-100088413621959/",
    "प्रकाशबन्धु अर्याल",
    false,
    "९८५६०३०५९२",
    "ompba42syangja@gmail.com"
  ],
  [
    "मनाङ",
    "गण्डकी",
    "चामे",
    "०६६-४४०१२५",
    "https://manang.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "ध्रुवप्रसाद कोइराला",
    false,
    "९८५४०३१००२",
    "dpk041@yahoo.com"
  ],
  [
    "मुस्ताङ",
    "गण्डकी",
    "जोमसोम",
    "०६९-४४०१२५",
    "https://mustang.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "रामेश्वर लामिछाने",
    false,
    "९८५७६५०१३७",
    "rameshwarlamichhane050@gmail.com"
  ],
  [
    "म्याग्दी",
    "गण्डकी",
    "बेनी",
    "०६९-५२०१०५",
    "https://myagdi.edcu.gov.np",
    "deomyagdi@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.myagdi.2025/",
    "विदुर शर्मा चापागाईं",
    false,
    "९८५७६४४३४५",
    "chapagainbidur@gmail.com"
  ],
  [
    "नवलपरासी पूर्व",
    "गण्डकी",
    "कावासोती",
    "०७८-५४१११८",
    "https://nawalparasi-east.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/p/%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%A4%E0%A4%A5%E0%A4%BE-%E0%A4%B8%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%B5%E0%A4%AF-%E0%A4%87%E0%A4%95%E0%A4%BE%E0%A4%87%E0%A4%A8%E0%A4%B5%E0%A4%B2%E0%A4%AA%E0%A5%81%E0%A4%B0-100064023854072/",
    "दिपेन्द्रराज श्रेष्ठ",
    false,
    "९८५५०२७६६३",
    "drshtd@gmail.com"
  ],
  [
    "नवलपरासी पश्चिम",
    "लुम्बिनी",
    "परासी",
    "०७८-५२०१२५",
    "https://nawalparasi-west.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcunawalparasi.west/",
    "महेन्द्र सुवेदी",
    false,
    "९८४७०३४०८३",
    "mahendrasubedi21@gmail.com"
  ],
  [
    "रुपन्देही",
    "लुम्बिनी",
    "भैरहवा",
    "०७१-५२०१७९",
    "https://rupandehi.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/p/%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%A4%E0%A4%A5%E0%A4%BE-%E0%A4%B8%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%B5%E0%A4%AF-%E0%A4%87%E0%A4%95%E0%A4%BE%E0%A4%87-%E0%A4%B0%E0%A5%81%E0%A4%AA%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%87%E0%A4%B9%E0%A5%80-61571977817757/",
    "विष्णुप्रसाद पन्थी",
    false,
    "९८४१११५२६२",
    "panthibishnu2072@gmail.com"
  ],
  [
    "कपिलवस्तु",
    "लुम्बिनी",
    "तौलिहवा",
    "०७६-५६००११",
    "https://kapilvastu.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/deokapilvastu/",
    "माधव बन्जाडे",
    false,
    "९८५७०६९०७०",
    "banjademdv@gmail.com"
  ],
  [
    "पाल्पा",
    "लुम्बिनी",
    "तानसेन",
    "०७५-५२०१२५",
    "https://palpa.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "प्रेमराज खरेल",
    false,
    "९८६४५१२३११",
    "premrajkharel@gmail.com"
  ],
  [
    "अर्घाखाँची",
    "लुम्बिनी",
    "सन्धिखर्क",
    "०७७-५२०१२५",
    "https://arghakhanchi.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "विष्णु प्रसाद बेल्वासे",
    false,
    "९८५७८४४१५०",
    "belbasebsn10@gmail.com"
  ],
  [
    "गुल्मी",
    "लुम्बिनी",
    "तमघास",
    "०७९-५२०१२५",
    "https://gulmi.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "मित्र प्रसाद गौतम",
    false,
    "९८४७१०५३६१",
    "mitragautam@gmail.com"
  ],
  [
    "दाङ",
    "लुम्बिनी",
    "घोराही",
    "०८२-५६२२१०",
    "https://dang.edcu.gov.np",
    "deoghorahi@gmail.com",
    "n/a",
    "https://www.facebook.com/p/%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%A4%E0%A4%A5%E0%A4%BE-%E0%A4%B8%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%B5%E0%A4%AF-%E0%A4%87%E0%A4%95%E0%A4%BE%E0%A4%87-%E0%A4%A6%E0%A4%BE%E0%A4%99-100081140841458/",
    "देवमणी चौधरी",
    true,
    "९८५७८३६४९९",
    "dvchaudhary268@gmail.com"
  ],
  [
    "प्युठान",
    "लुम्बिनी",
    "खलंगा",
    "०८६-४२०१२५",
    "https://pyuthan.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "दुर्गाबहादुर खड्का",
    false,
    "९८४७८३९८३१",
    "durgabdrkhadka@gmail.com"
  ],
  [
    "रोल्पा",
    "लुम्बिनी",
    "लिवाङ",
    "०८६-४४०१२५",
    "https://rolpa.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "लाल बहादुर घर्तिमगर",
    false,
    "९८५७८४४०४५",
    ""
  ],
  [
    "पूर्वी रुकुम",
    "लुम्बिनी",
    "रुकुमकोट",
    "n/a",
    "https://rukumeast.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "तिलक गौतम",
    false,
    "९८४८१५२४००",
    ""
  ],
  [
    "बाँके",
    "लुम्बिनी",
    "नेपालगन्ज",
    "०८१-५२०१३९",
    "https://banke.edcu.gov.np",
    "deobanke@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.banke.deo/",
    "धनसुदन चौलागाईं",
    false,
    "९८४८०२०३२२",
    "dhansudan2030@gmail.com"
  ],
  [
    "बर्दिया",
    "लुम्बिनी",
    "गुलेरिया",
    "०८४-४२०१13",
    "https://bardiya.edcu.gov.np",
    "deobardiya@gmail.com",
    "n/a",
    "https://www.facebook.com/EDCUBardiya/",
    "सूर्यबहादुर खत्री",
    false,
    "९८५८३२०२८६",
    "suryak988@gmail.com"
  ],
  [
    "पश्चिम रुकुम",
    "कर्णाली",
    "मुसिकोट",
    "०८८-५३०१२५",
    "https://rukumwest.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "माधवी पुन",
    false,
    "९८४७९३६२१८",
    ""
  ],
  [
    "सल्यान",
    "कर्णाली",
    "खलंगा",
    "०८८-५२०१२५",
    "https://salyan.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "शेर बहादुर रोका",
    false,
    "९८४८०२०२२७",
    ""
  ],
  [
    "डोल्पा",
    "कर्णाली",
    "दुनै",
    "n/a",
    "https://dolpa.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "डायमण पुन",
    false,
    "९८४७८८८४३२",
    "dayamanp37@gmail.com"
  ],
  [
    "मुगु",
    "कर्णाली",
    "गमगढी",
    "०८३-५२२४०८",
    "https://mugu.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/deo.mugu/",
    "हर्क बहादुर सिंह",
    false,
    "९७६१६१२३१४",
    ""
  ],
  [
    "हुम्ला",
    "कर्णाली",
    "सिमिकोट",
    "n/a",
    "https://humla.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/p/Edcu-Humla-61559115248804/",
    "विष्णु बहादुर शाही",
    false,
    "९८४८३१६६५५",
    "shahibishnu394@gmail.com"
  ],
  [
    "जुम्ला",
    "कर्णाली",
    "खलंगा",
    "०८७-५२०००९",
    "https://jumla.edcu.gov.np",
    "deojumla4@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.jumla.2025/",
    "रछाने लोहार",
    false,
    "९८५११०६४७४",
    "rachhane@gmail.com"
  ],
  [
    "कालीकोट",
    "कर्णाली",
    "मान्म",
    "n/a",
    "https://kalikot.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "हर्षप्रसाद चौलागाईं",
    false,
    "९८४८३११९८०",
    "harshaprasadchaulagain@gmail.com"
  ],
  [
    "दैलेख",
    "कर्णाली",
    "नारायण",
    "०८९-४२०१२५",
    "https://dailekh.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu.dailekh/",
    "रमेश बहादुर मल्ल",
    false,
    "९८४८३००५२२",
    "rameshmalla522@gmail.com"
  ],
  [
    "जाजरकोट",
    "कर्णाली",
    "खलंगा",
    "०८९-४३०११६ ",
    "https://jajarkot.edcu.gov.np",
    "deo.jajarkot@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.jajarkot/",
    "यज्ञेश्वर खत्री",
    false,
    "९८५८०५२०७६",
    "ykhatri126@gmail.com"
  ],
  [
    "सुर्खेत",
    "कर्णाली",
    "वीरेन्द्रनगर",
    "०८३-५२२४०८ ",
    "https://surkhet.edcu.gov.np",
    "deosurkhet123@gmail.com",
    "n/a",
    "https://www.facebook.com/p/%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A5%8D%E0%A4%B7%E0%A4%BE-%E0%A4%B5%E0%A4%BF%E0%A4%95%E0%A4%BE%E0%A4%B8-%E0%A4%A8%E0%A4%BF%E0%A4%B0%E0%A5%8D%E0%A4%A6%E0%A5%87%E0%A4%B6%E0%A4%A8%E0%A4%BE%E0%A4%B2%E0%A4%AF-%E0%A4%95%E0%A4%B0%E0%A5%8D%E0%A4%A3%E0%A4%BE%E0%A4%B2%E0%A5%80-%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%A6%E0%A5%87%E0%A4%B6-%E0%A4%B8%E0%A5%81%E0%A4%B0%E0%A5%8D%E0%A4%96%E0%A5%87%E0%A4%A4-100089200014792/",
    "महेशकुमार खनाल",
    true,
    "९८५८०५४०५७",
    ""
  ],
  [
    "बाजुरा",
    "सुदूरपश्चिम",
    "मार्तडी",
    "०९७ -५४१०३५",
    "https://bajura.edcu.gov.np",
    "edcubajura@gmail.com",
    "n/a",
    "https://www.facebook.com/edcubajura/",
    "चक्रबहादुर कुँजेडा",
    false,
    "९८६५७५६३३२",
    "kunjedacb32@gmail.com"
  ],
  [
    "बझाङ",
    "सुदूरपश्चिम",
    "चैनपुर",
    "०९२-४२०१२५",
    "https://bajhang.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/p/Edcu-Bajhang-61554287381005/",
    "सुरेन्द्रबहादुर कठायत",
    false,
    "९८६४३२०४१२",
    "kathayatsb123@gmail.com"
  ],
  [
    "डोटी",
    "सुदूरपश्चिम",
    "सिलगढी",
    "०९४-४२०१3५",
    "https://doti.edcu.gov.np",
    "deodoti70@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.doti/",
    "भिमप्रसाद पनेरु",
    false,
    "९८५८४३३३८९",
    ""
  ],
  [
    "अछाम",
    "सुदूरपश्चिम",
    "मंगलसेन",
    "०९७-६२०१२५",
    "https://achham.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/groups/506281932865290/",
    "अम्बादत्त जोशी",
    false,
    "९८४८७४२५५६",
    ""
  ],
  [
    "दार्चुला",
    "सुदूरपश्चिम",
    "खलंगा",
    "०९३-४२०१३५",
    "https://darchula.edcu.gov.np",
    "darchulaedcu@gmail.com",
    "n/a",
    "https://www.facebook.com/edcu.darchula",
    "जयराज पन्त",
    false,
    "९८४८५२९७५५",
    ""
  ],
  [
    "बैतडी",
    "सुदूरपश्चिम",
    "गढी",
    "०९५-४२०१२५",
    "https://baitadi.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu.baitadi/",
    "दशरथ दत्त भट्ट",
    false,
    "९८४८८७८६९३",
    "dashrath.bhatta1@gmail.com"
  ],
  [
    "डडेल्धुरा",
    "सुदूरपश्चिम",
    "अमरगढी",
    "०९१-४२०१२८",
    "https://dadeldhura.edcu.gov.np",
    "n/a",
    "n/a",
    "n/a",
    "खडक बहादुर महता",
    false,
    "९८६८७३७२५८",
    "mkhadakbdr4@gmail.com"
  ],
  [
    "कञ्चनपुर",
    "सुदूरपश्चिम",
    "महेन्द्रनगर",
    "०९९-५२०१३५",
    "https://kanchanpur.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu.kanchanpur/",
    "दीपकराज कलौनी",
    false,
    "९८४८७८२४७३",
    "kalaunideepakra@gmail.com"
  ],
  [
    "कैलाली",
    "सुदूरपश्चिम",
    "धनगढी",
    "०९१-५२०१५४",
    "https://kailali.edcu.gov.np",
    "n/a",
    "n/a",
    "https://www.facebook.com/edcu.kailali/",
    "जीवन न्यौपाने",
    false,
    "९८५८०२५९८०",
    "jneupane980@gmail.com"
  ]
];

export const getSeedEdcuRecords = (): EdcuLiveRecord[] => {
  return SEED_SHEET_ROWS.slice(1).map(mapSheetRow).filter(item => Boolean(item.district));
};

export function readCachedRows(): any[][] | null {
  try {
    if (typeof window === "undefined") return null;
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    return cached && Array.isArray(cached.rows) && cached.rows.length > 1 ? cached.rows : null;
  } catch {
    return null;
  }
}

export function storeCachedRows(rows: any[][]): void {
  try {
    if (typeof window === "undefined") return;
    localStorage.setItem(CACHE_KEY, JSON.stringify({ rows, savedAt: Date.now() }));
  } catch {
    // ignore
  }
}

export async function fetchLiveEdcuRows(attempts = 2): Promise<EdcuLiveRecord[]> {
  let lastError: any;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch(SCRIPT_URL, {
        signal: controller.signal,
        cache: "no-store"
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const rows = await response.json();
      if (!Array.isArray(rows) || rows.length < 2) throw new Error("Invalid rows structure");
      clearTimeout(timeout);
      storeCachedRows(rows);
      return rows.slice(1).map(mapSheetRow).filter(item => Boolean(item.district));
    } catch (err) {
      clearTimeout(timeout);
      lastError = err;
      if (attempt < attempts) {
        await new Promise(r => setTimeout(r, 600));
      }
    }
  }
  throw lastError;
}
