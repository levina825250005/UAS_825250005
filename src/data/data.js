// Isi menu navbar. "sub" = isi dropdown, "to" = link tujuan (route di React Router)
// Contact nggak punya sub, jadi langsung ada "to"-nya
export const menuItems = [
  { label: "Home", sub: [{ label: "Home", to: "/" }, { label: "Home Two", to: "/home-two" }] },
  { label: "Yesht Rent", sub: [{ label: "Our Yachts", to: "/our-yachts" }] },
  {
    label: "Destinations",
    sub: [
      { label: "Popular Destinations", to: "/popular-destinations" },
      { label: "Destinations Details", to: "/destinations-details" },
    ],
  },
  { label: "Blog", sub: [{ label: "Blog Grid", to: "/blog-grid" }] },
  { label: "Contact", to: "/contact" },
];

// Slide di bagian hero Home (yang gede paling atas)
export const heroSlides = [
  { img: "hero1", title: "Our Premier Boats", text: "Enjoy the perfect service and luxury" },
  { img: "hero2", title: "Luxury Yacht Charter", text: "Sail the world in absolute comfort" },
];

// Slide hero buat halaman Home Two
export const heroTwoSlides = [
  { img: "hero-two-1", title: "Boats and Yacht Rental" },
  { img: "hero-two-2", title: "Boats and Yacht Rental" },
];

// Poin-poin di section About (judul + deskripsi singkat)
export const aboutPoints = [
  { title: "Exciting Places", text: "Lorem ipsum scelerisque molestie id molestie magna etiam sollicitudin tempus consectetur conubia, the nunc." },
  { title: "Different Yachts", text: "Lorem ipsum scelerisque molestie id molestie magna etiam sollicitudin tempus consectetur conubia, the nunc." },
];

// Daftar kapal di section Fleet (3 kartu)
export const fleet = [
  { name: "Aperahama Yacht", img: "fleet1" },
  { name: "Pershing 2023 Yacht", img: "fleet2" },
  { name: "Parahita Yacht", img: "fleet3" },
];

// Section "What We Offer"
export const offers = [
  { name: "Yacht", icon: "fa-anchor" },
  { name: "Yacht Charters", icon: "fa-dharmachakra" },
  { name: "Management", icon: "fa-shuffle" },
];

// Data destinasi buat grid "The Perfect Destinations"
// ini yang bikin susunannya nggak rata, kayak di desain
export const destinations = [
  { name: "Switzerland", img: "dest1", cls: "d-big" },
  { name: "United Kingdom", img: "dest2", cls: "d-tall" },
  { name: "Bangladesh", img: "dest3", cls: "d-small" },
  { name: "Thailand", img: "dest4", cls: "d-small" },
  { name: "Singapore", img: "dest5", cls: "d-small" },
  { name: "Dubai Desert", img: "dest6", cls: "d-small" },
  { name: "Middle East", img: "dest7", cls: "d-tall2" },
];

// Angka yang muter naik (counter animasi) + labelnya
export const counters = [
  { number: 914, label: "Yachts to See" },
  { number: 124, label: "Charter Destination" },
  { number: 75, label: "Year in Business" },
  { number: 85, label: "Yachts Sold" },
];

// Teks lorem ditaro di variabel, biar nggak copy-paste 6 kali di bawah
const lorem =
  "Vestibulum eu quam nec neque pellentesqe efficitur id eget nisl. Proin porta est convall lacus blandit pretium sed non enim. Maece lacinia non orci at aliquam.";

// 6 kartu fitur (icon + judul + deskripsi). Deskripsinya pakai variabel lorem di atas
export const features = [
  { title: "Charter Guide", icon: "fa-gear", text: lorem },
  { title: "TV And Music", icon: "fa-tv", text: lorem },
  { title: "Yacht Service", icon: "fa-chart-line", text: lorem },
  { title: "Free Wifi", icon: "fa-wifi", text: lorem },
  { title: "Event Planing", icon: "fa-people-group", text: lorem },
  { title: "Unbiased global", icon: "fa-globe", text: lorem },
];

// Testimoni di Home (cuma nama + foto)
export const testimonialsHome = [
  { name: "Rakib Roni", img: "user1" },
  { name: "Lisa J. Franco", img: "user2" },
  { name: "Mydul Islam", img: "user3" },
];

// Anggota tim kru kapal
export const team = [
  { name: "James Estrada", role: "Captain", img: "team1" },
  { name: "Albert Keys", role: "Second Captain", img: "team2" },
  { name: "Anthony Allen", role: "Skipper", img: "team3" },
  { name: "Micah Click", role: "Skipper", img: "team4" },
];

// Section News di Home: 1 berita besar (kiri) + 4 berita kecil (kanan)
export const newsBig = { title: "Top Gorgeous Yachts In The History Of The Boat Sailing", tag: "Boat Trip", img: "news-big" };
export const newsSmall = [
  { title: "Explorer yacht unveils exciting itinerary...", img: "news1" },
  { title: "Enjoy the view of the shore from a yacht...", img: "news2" },
  { title: "Bahamas announce new yacht charter tax...", img: "news3" },
  { title: "Superyacht set to join the charter fleet...", img: "news4" },
];

// Home Two
// Isinya angka doang, 3 elemen = nanti .map() bikin 3 kartu
// (pakainya cuma buat ngulang kartu, isinya nggak dipakai)
export const bookingCards = [0, 1, 2]; // 3 kartu "Book For Activities" di bawah
// Pilihan buat <select> (dropdown) di form booking
export const boatOptions = ["Boat Meters", "Saab", "Opel", "Audi"];

// Testimoni di Home Two (ada tanggalnya juga)
export const testimonialsTwo = [
  { name: "Maydul Islam", date: "Nov 2022, Charter Sailboat", img: "user-a" },
  { name: "Mariya Soniya", date: "Nov 2022, Charter Sailboat", img: "user-b" },
  { name: "Rakib Hasan", date: "Dec 2022, Charter Sailboat", img: "user-c" },
  { name: "Lisa Franco", date: "Jan 2023, Charter Sailboat", img: "user-d" },
];
// Teks review yang tampil di slider testimoni
export const testimonialText =
  "“Thanks to Floaty's bookings attitudes durings charter week, we had amazing The Saronic Islands.Floaty makes uss Week a one-time I first rented a yacht Langong in 1999...”";

// Section "Why Choose Us" (9 kotak icon)
export const whyChoose = [
  { title: "Skippered charter", icon: "fa-life-ring" },
  { title: "Skippered charter", icon: "fa-dharmachakra" },
  { title: "Super easy crud", icon: "fa-user-tie" },
  { title: "There's whole crud", icon: "fa-basket-shopping" },
  { title: "Cabin cruiser", icon: "fa-sailboat" },
  { title: "Skippered Charter", icon: "fa-scissors" },
  { title: "Boat Sailing", icon: "fa-person-rowing" },
  { title: "5Star Hotels", icon: "fa-star" },
  { title: "Event Planning", icon: "fa-calendar-days" },
];

// Kartu "Yacht & Boats For All Seasons" di Home Two (3 kartu)
// dipakai di Home Two dan halaman Destinations Details
export const seasons = [
  { name: "Boats De La Presquile", place: "CENTRAL CROATIA", price: 7500, img: "season1" },
  { name: "Aquavita Boats", place: "New York USA", price: 8500, img: "season2" },
  { name: "Axioma Boats", place: "CENTRAL CROATIA", price: 7200, img: "season3" },
  { name: "Alphas Yacht", place: "New York USA", price: 7600, img: "season4" },
  { name: "Turners Yacht", place: "CENTRAL CROATIA", price: 6400, img: "season5" },
  { name: "Bali Seagull", place: "New York USA", price: 7100, img: "season6" },
];

// Nama-nama gambar buat galeri exhibition (5 foto)
export const exhibition = ["ex1", "ex2", "ex3", "ex4", "ex5"];

// Paket harga 
export const plans = [
  { name: "Basic Package", price: 55, dark: false, off: [3, 4] },
  { name: "Regular Package", price: 60, dark: true, off: [3] },
  { name: "Deluxe Package", price: 80, dark: false, off: [] },
];
// Daftar fitur yang ditampilin di semua paket (paket Basic nggak dapet fitur ke-4 dan ke-5, Regular nggak dapet fitur ke-4, Deluxe dapet semua)
export const planFeatures = ["Free breakfast", "Free Champagne", "Special Treatment", "24/7 Full Support", "Delicious dinar"];

// Blog di Home Two 
export const blogsTwo = [
  { title: "Bahamas announce new yacht charter tax...", img: "blog1" },
  { title: "Superyacht set to join the charter fleet...", img: "blog2" },
  { title: "Explorer yacht unveils exciting itinerary...", img: "blog3" },
  { title: "Enjoy the view of the shore from a yacht...", img: "blog4" },
  { title: "Deserts in Canada: Arizona's Arid, Artistic Desert Oasis", img: "blog5" },
  { title: "Jungles In Australia: Vermont's Rugged, Retro Ski Mountain", img: "blog6" },
];

// Link "Quicklinks" di footer
export const footerLinks = ["Home", "Yesht Rent", "Destination", "Pages", "Blog", "Contact"];
// Gambar buat Gallery di footer (4 foto kecil, grid 2x2)
export const gallery = ["g1", "g2", "g3", "g4"];

// Halaman Our Yachts
// Dipakai di komponen YachtGrid. Di-.map() jadi kartu,
// di layout Bootstrap tiap kotak dibungkus col-lg-4 (3 kolom di layar gede)
export const yachts = [
  { name: "Manhattan Sky Tour", place: "CENTRAL CROATIA", rating: 4.5, price: 7500, img: "fleet1" },
  { name: "Rock, Mexico", place: "CENTRAL CROATIA", rating: 4.5, price: 7500, img: "fleet2" },
  { name: "Seine River Evening", place: "CENTRAL CROATIA", rating: 4.5, price: 7500, img: "fleet3" },
  { name: "Manhattan Sky Tour", place: "CENTRAL CROATIA", rating: 4.5, price: 7500, img: "ex1" },
  { name: "Tour in New York", place: "CENTRAL CROATIA", rating: 4.5, price: 7500, img: "ex2" },
  { name: "Rome, Italy", place: "CENTRAL CROATIA", rating: 4.5, price: 7500, img: "ex3" },
];

// Halaman Blog Grid 
// Dipakai di komponen BlogGrid (3 kolom pakai Bootstrap col-lg-4)
export const blogGrid = [
  { title: "Top Gorgeous Yachts In The History Of The Boat Sailing", img: "news-big", h: 208 },
  { title: "Bahamas announce new yacht charter tax...", img: "blog1", h: 222 },
  { title: "Superyacht set to join the charter fleet...", img: "blog2", h: 222 },
  { title: "Explorer yacht unveils exciting itinerary...", img: "blog3", h: 222 },
  { title: "Enjoy the view of the shore from a yacht...", img: "blog4", h: 222 },
  { title: "Deserts in Canada: Arizona's Arid, Artistic Desert Oasis", img: "blog5", h: 209 },
];