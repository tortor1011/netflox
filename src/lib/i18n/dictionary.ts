export type Locale = "th" | "en";

export const DEFAULT_LOCALE: Locale = "th";
export const LOCALE_COOKIE_KEY = "netflox-locale";

export const dictionaries = {
  th: {
    header: {
      home: "หน้าแรก",
      search: "ค้นหา",
      myList: "รายการของฉัน",
      login: "เข้าสู่ระบบ",
      searchPlaceholder: "ค้นหาหนังและซีรีส์...",
      searchButton: "ค้นหา",
    },
    languageToggle: {
      buttonLabel: "TH | EN",
      switchToThai: "สลับเป็นภาษาไทย",
      switchToEnglish: "Switch to English",
    },
    home: {
      loadError: "ไม่สามารถโหลดรายการหนังได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง",
      trendingNow: "กำลังมาแรงตอนนี้",
      originals: "Netflox Originals",
      top10: "Top 10 วันนี้",
      actionThrillers: "แอ็กชันระทึกขวัญ",
      comedySpecials: "คอเมดี้แนะนำ",
      horrorFilms: "หนังสยองขวัญ",
      romance: "โรแมนติก",
      documentaries: "สารคดี",
    },
    hero: {
      match: "ตรงใจ",
      play: "เล่น",
      moreInfo: "ข้อมูลเพิ่มเติม",
    },
    titleCard: {
      unknownYear: "ไม่ทราบปี",
      play: "เล่น",
      add: "เพิ่ม",
      inMyList: "อยู่ในรายการแล้ว",
    },
    searchPage: {
      loading: "กำลังโหลดหน้าค้นหา...",
    },
    searchView: {
      title: "ค้นหา",
      subtitle: "ค้นหาหนังหรือซีรีส์จากชื่อเรื่อง",
      inputPlaceholder: "ค้นหาหนังหรือซีรีส์...",
      enterPrompt: "พิมพ์คำค้นหาเพื่อเริ่มดูผลลัพธ์",
      searching: "กำลังค้นหา...",
      error: "เกิดข้อผิดพลาดระหว่างค้นหา กรุณาลองใหม่",
      noResultsPrefix: "ไม่พบผลลัพธ์สำหรับ",
      resultsFor: "ผลลัพธ์สำหรับ",
      scrollForMore: "เลื่อนเพื่อดูเพิ่มเติม",
      endOfResults: "จบผลลัพธ์แล้ว",
    },
    login: {
      title: "เข้าสู่ระบบ",
      emailPlaceholder: "อีเมลหรือเบอร์มือถือ",
      passwordPlaceholder: "รหัสผ่าน",
      signInButton: "เข้าสู่ระบบ",
      rememberMe: "จดจำฉัน",
      newToNetflox: "ยังใหม่กับ Netflox?",
      signUpNow: "สมัครตอนนี้",
    },
    myList: {
      loading: "กำลังโหลด...",
      title: "รายการของฉัน",
      subtitleLoggedIn: "หนังและซีรีส์ที่คุณบันทึกไว้",
      subtitleLoggedOut: "กรุณาเข้าสู่ระบบเพื่อบันทึกรายการ",
      savedTitles: "รายการที่บันทึก",
      signInPromptSuffix: "เพื่อดูและจัดการรายการของคุณ",
      emptyPrompt: "ยังไม่มีรายการที่บันทึกไว้ ลองเลือกเรื่องที่ชอบแล้วกดเพิ่มในรายการ",
      exploreNow: "ไปเลือกดูเลย",
    },
    movieDetail: {
      match: "ตรงใจ",
      noSynopsis: "ยังไม่มีคำอธิบายเรื่อง",
      type: "ประเภท",
      rating: "คะแนน",
      genres: "แนว",
      backHome: "กลับหน้าแรก",
      browseMore: "ดูเรื่องอื่นต่อ",
    },
    titlePage: {
      titleDetail: "รายละเอียดเรื่อง",
      watch: "รับชม",
      openSourceLink: "เปิดลิงก์ต้นทาง",
      moreLikeThis: "เรื่องที่คล้ายกัน",
      details: "รายละเอียด",
    },
    watchPage: {
      providerBlocked: "ผู้ให้บริการนี้ไม่อนุญาตให้ฝังวิดีโอใน iframe",
      openSourceLink: "เปิดลิงก์ต้นทาง",
      backToTitleDetails: "กลับไปหน้ารายละเอียด",
      openSourceProvider: "เปิดผู้ให้บริการต้นทาง",
      nowPlaying: "กำลังเล่น",
    },
    notFound: {
      title: "ไม่พบหน้าที่ต้องการ",
      description: "หน้าที่คุณเรียกดูไม่มีอยู่ในแคตตาล็อกเดโมนี้",
      backHome: "กลับหน้าแรก",
    },
    titleActions: {
      stateSyncUnavailable: "ไม่สามารถซิงก์สถานะได้ ขณะนี้ยังอยู่ในโหมดเดโม",
      updateFailed: "อัปเดตรายการของฉันไม่สำเร็จ",
      addedToMyList: "เพิ่มเข้า My List แล้ว",
      removedFromMyList: "นำออกจาก My List แล้ว",
      inMyList: "อยู่ใน My List",
      addToMyList: "เพิ่มเข้า My List",
    },
    watchProgress: {
      title: "ความคืบหน้าการรับชม",
      current: "ปัจจุบัน",
      saveFailed: "บันทึกความคืบหน้าไม่สำเร็จ",
      markedCompleted: "ทำเครื่องหมายว่าดูจบแล้ว",
      progressSaved: "บันทึกความคืบหน้าที่",
      complete: "ดูจบ",
    },
  },
  en: {
    header: {
      home: "Home",
      search: "Search",
      myList: "My List",
      login: "Login",
      searchPlaceholder: "Search movies and shows...",
      searchButton: "Search",
    },
    languageToggle: {
      buttonLabel: "EN | TH",
      switchToThai: "เปลี่ยนเป็นภาษาไทย",
      switchToEnglish: "Switch to English",
    },
    home: {
      loadError: "Unable to load movies right now. Please try again.",
      trendingNow: "Trending Now",
      originals: "Netflox Originals",
      top10: "Top 10 Today",
      actionThrillers: "Action Thrillers",
      comedySpecials: "Comedy Specials",
      horrorFilms: "Horror Films",
      romance: "Romance",
      documentaries: "Documentaries",
    },
    hero: {
      match: "Match",
      play: "Play",
      moreInfo: "More Info",
    },
    titleCard: {
      unknownYear: "Unknown",
      play: "Play",
      add: "Add",
      inMyList: "In My List",
    },
    searchPage: {
      loading: "Loading search view...",
    },
    searchView: {
      title: "Search",
      subtitle: "Find titles by name.",
      inputPlaceholder: "Search for movies, TV shows...",
      enterPrompt: "Enter a search term to find movies and TV shows.",
      searching: "Searching...",
      error: "Error fetching search results. Please try again.",
      noResultsPrefix: "No results found for",
      resultsFor: "Results for",
      scrollForMore: "Scroll for more",
      endOfResults: "End of results",
    },
    login: {
      title: "Sign In",
      emailPlaceholder: "Email or mobile number",
      passwordPlaceholder: "Password",
      signInButton: "Sign In",
      rememberMe: "Remember me",
      newToNetflox: "New to Netflox?",
      signUpNow: "Sign up now",
    },
    myList: {
      loading: "Loading...",
      title: "My List",
      subtitleLoggedIn: "Your personal saved titles.",
      subtitleLoggedOut: "Please log in to save titles to your list.",
      savedTitles: "Saved Titles",
      signInPromptSuffix: "to view and manage your list.",
      emptyPrompt: "Nothing saved yet. Explore our catalog and click Add to My List.",
      exploreNow: "Explore now",
    },
    movieDetail: {
      match: "Match",
      noSynopsis: "No synopsis available.",
      type: "Type",
      rating: "Rating",
      genres: "Genres",
      backHome: "Back to Home",
      browseMore: "Browse More",
    },
    titlePage: {
      titleDetail: "Title Detail",
      watch: "Watch",
      openSourceLink: "Open Source Link",
      moreLikeThis: "More Like This",
      details: "Details",
    },
    watchPage: {
      providerBlocked: "This provider blocks iframe embedding for this content.",
      openSourceLink: "Open Source Link",
      backToTitleDetails: "Back to title details",
      openSourceProvider: "Open source provider",
      nowPlaying: "Now Playing",
    },
    notFound: {
      title: "Title not found",
      description: "The page you requested is not available in this demo catalog.",
      backHome: "Back to Home",
    },
    titleActions: {
      stateSyncUnavailable: "State sync unavailable. Demo mode still active.",
      updateFailed: "Unable to update My List right now.",
      addedToMyList: "Added to My List",
      removedFromMyList: "Removed from My List",
      inMyList: "In My List",
      addToMyList: "Add to My List",
    },
    watchProgress: {
      title: "Watching Progress",
      current: "Current",
      saveFailed: "Could not save progress.",
      markedCompleted: "Marked as completed.",
      progressSaved: "Progress saved at",
      complete: "Complete",
    },
  },
} as const;

export type AppDictionary = (typeof dictionaries)["en"];

export function resolveLocale(input?: string | null): Locale {
  if (input === "th" || input === "en") {
    return input;
  }

  return DEFAULT_LOCALE;
}

export function getDictionary(locale: Locale): AppDictionary {
  return dictionaries[locale];
}
