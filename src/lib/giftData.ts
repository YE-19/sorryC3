// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Shown in the intro "Make a wish, [name]!"
  senderName?: string;    // Signature at the bottom of the letter (e.g., "Aya ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main birthday card image
  message: string;        // The first birthday message (supports \n for line breaks)
  message2?: string;      // The second message before the second song
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color
  photos?: string[];      // Optional: list of photos for the memories screen
  passcode?: string;      // Optional: password protection for the gift
  songTitle?: string;     // Title of the song on the music player
  songArtist?: string;    // Artist of the song
  songCover?: string;     // Cover image for the song card
  songSrc?: string;       // Audio file path
  songs?: { title: string; artist: string; cover: string; src: string }[];
}

const remasGift: GiftData = {
  name: "Remas",
  envelopeImage: "/images/envelope-aya.png",
  birthdayImage: "/images/birthday-aya.png",
  accentColor: "#9ca3af",
  passcode: "1/4/2026",
  photos: [
    "/images/pic1.jpg",
    "/images/pic2.jpg",
    "/images/pic3.jpg",
    "/images/pic4.jpg",
    "/images/pic5.jpg",
    "/images/pic6.jpg",
    "/images/pic7.jpg",
    "/images/pic8.jpg",
  ],
  songs: [
    { title: "Our Special Song", artist: "For You", cover: "/images/pic5.jpg", src: "/audio/song1.mp3" },
    { title: "Another Song For You", artist: "For You", cover: "/images/pic6.jpg", src: "/audio/song2.mp3" },
  ],
  message: `Remas ana b7bk awi awi w msh motkhyl 2ni youm akhsrek ana bgd msh aaref da ezay 7asal aslan wla fahem ay haga bas elhaga elwaheda ely fahmha e mot2ked mnha 2ni msh hsebek tdee3i mni w 2ni omri ma hkrrha wla ay haga shbhha f eldonia ashan msh h2dr akoon fe 27tmal akhsrek tani
Enti ya remas aktar had ana 7beeto f eldonia kolha w omri ma h7b zayek wla h3ooz 8eirek enti bgd andaf w atyb w ahsan had a2able f 7yati
Ala fekra ana b7b awi adl3ek bas msh b3rf a2ool eh roro wla ramosti wla habibti wla ro7i wla ro7 albi wla 7yati wla bateti wla baskooti wla mozti wla malbani wla farasi wla basbosti wla eshteti wla asal wla sokar wla 3yoni wla kol haga f 7yati w kda kda mhma kan elkalam ely ana ba2olo howa wla haga mn enti belnesbaly eh ya ahla roro
Ana asef msh httkrr tani abdan wla ay haga shbhha
Rbna ykhleena l ba3d ya habibti`,
};

const giftData: Record<string, GiftData> = {
  remas: remasGift,
  aya: remasGift,
  ayah: remasGift,
};

export default giftData;
