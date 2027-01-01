// =======================================================
// KONFIGURASI FIREBASE FIRESTORE (MARABUNTA-SPP-WEB)
// =======================================================
const firebaseConfig = {
  apiKey: "AIzaSyBfQZbMc6cdjzlOWRGJ6lr43qOUaU1ynL4",
  authDomain: "marabunta-spp.firebaseapp.com",
  projectId: "marabunta-spp",
  storageBucket: "marabunta-spp.firebasestorage.app",
  messagingSenderId: "390648324017",
  appId: "1:390648324017:web:4d3dc08dfc70fbedf1e790",
  measurementId: "G-HC4DH54Q6Y"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();
const DB_DOC_REF = db.collection('marabunta_spp').doc('database_utama');

const STORAGE_KEY = 'marabunta_spp_multiperiod_v2';
const LEGACY_STORAGE_KEY = 'marabunta_spp_dec_2026_v1';

const MONTH_NAMES = {
  '01': 'Januari', '02': 'Februari', '03': 'Maret', '04': 'April',
  '05': 'Mei', '06': 'Juni', '07': 'Juli', '08': 'Agustus',
  '09': 'September', '10': 'Oktober', '11': 'November', '12': 'Desember'
};

const CLASS_ORDER = [
  'Dasar 0 Rampal',
  'Dasar 1 Rampal',
  'Dasar 2 Rampal',
  'Pemula Rampal',
  'Prapres',
  'Prestasi 2026',
  'Cabang Pakisaji'
];

const CLASS_FEES = {
  'Dasar 0 Rampal': 225000,
  'Dasar 1 Rampal': 250000,
  'Dasar 2 Rampal': 275000,
  'Pemula Rampal': 300000,
  'Prapres': 350000,
  'Prestasi 2026': 350000,
  'Cabang Pakisaji': 250000
};

// Complete Initial Dataset from Marabunta Swimming Club PDFs (December 2026)
const INITIAL_DEC_2026 = [
  // ================= DASAR 0 RAMPAL (47) =================
  { id: 'd0-1', name: 'ARESA MAHERA RAFIKA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '01/12/2026', amount: 225000, note: '' },
  { id: 'd0-2', name: 'JOVANKA ERIZA ANANDHITA', className: 'Dasar 0 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'd0-3', name: 'KHALEED ARSYAD DARMATARA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '01/12/2026', amount: 225000, note: '' },
  { id: 'd0-4', name: 'ARZIKI ARTANABIL ZAVIER', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 225000, note: '' },
  { id: 'd0-5', name: 'MUHAMMAD ZAKARIYA ALHAN', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '09/12/2026', amount: 225000, note: '' },
  { id: 'd0-6', name: 'REKA GAJENDRA DARYONO', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '02/12/2026', amount: 225000, note: '' },
  { id: 'd0-7', name: 'SYAIMA HAFIDZ BAHMID', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '11/12/2026', amount: 225000, note: '' },
  { id: 'd0-8', name: 'SABRINA KHOIRUNNISA HARDIKO', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 225000, note: '' },
  { id: 'd0-9', name: 'ALVIN ZAIDAN PRADANA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '02/12/2026', amount: 225000, note: '' },
  { id: 'd0-10', name: 'CHEISYA HAFIZAH', className: 'Dasar 0 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'd0-11', name: 'HELEN ERNESTA HERSA AULIA', className: 'Dasar 0 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'd0-12', name: 'KYN ALVEASESHA ANDERIO', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '11/12/2026', amount: 225000, note: '' },
  { id: 'd0-13', name: 'ZIANDRA NAYAKA IBRAHIM', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '06/12/2026', amount: 225000, note: '' },
  { id: 'd0-14', name: 'MISHAEL ARSYILA WICAKSONO', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 225000, note: '' },
  { id: 'd0-15', name: 'ADAM SYAQIF ALFARIZQI', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '03/12/2026', amount: 225000, note: '' },
  { id: 'd0-16', name: 'ARZAQILLA AISYAH MUTIARA HUDA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '03/12/2026', amount: 225000, note: '' },
  { id: 'd0-17', name: 'SALMA ZAHIRA ISNANIA PUTRI', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '06/12/2026', amount: 225000, note: '' },
  { id: 'd0-18', name: 'KEN AYDAN SAYYID NIZAMI', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 225000, note: '' },
  { id: 'd0-19', name: 'KHAYLA ALMEERA RAFANI SAPUTRI', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '06/12/2026', amount: 225000, note: '' },
  { id: 'd0-20', name: 'KALANDRA YUSUF ALANAKHALEED ROHMAN', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '07/12/2026', amount: 225000, note: '' },
  { id: 'd0-21', name: 'AHMAD BRAIDEN RYUU ABDILLAH', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 225000, note: 'naik kelas' },
  { id: 'd0-22', name: 'IBRAHIM ZINEDINE ALFARAZKY', className: 'Dasar 0 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'cuti sakit' },
  { id: 'd0-23', name: 'HILMI AHMAD RAFLI', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '07/12/2026', amount: 225000, note: '' },
  { id: 'd0-24', name: 'ELVANO RAVINDRA JAYA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 225000, note: '' },
  { id: 'd0-25', name: 'MALIHAH RAFANIA FAKHIRA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 225000, note: '' },
  { id: 'd0-26', name: 'KAUTSAR ADIWANGSA PRAYOGI', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '03/12/2026', amount: 225000, note: '' },
  { id: 'd0-27', name: 'MUHAMMAD BENTANG BUANA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '26/11/2026', amount: 225000, note: 'naik kelas' },
  { id: 'd0-28', name: 'MAHIRA KHAIRANI A', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '03/12/2026', amount: 225000, note: '' },
  { id: 'd0-29', name: 'NATHANIA CALLISTA PD', className: 'Dasar 0 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'd0-30', name: 'SHOLEH ZACKY', className: 'Dasar 0 Rampal', status: 'BELUM LUNAS', date: 'OFF', amount: 0, note: 'OFF' },
  { id: 'd0-31', name: 'ZAID HAMUD', className: 'Dasar 0 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'd0-32', name: 'ANDRA RAMADHAN ARDIANSYAH', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 225000, note: 'hari Minggu' },
  { id: 'd0-33', name: 'MUHAMMAD RAMDHAN AWWALIY', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '11/12/2026', amount: 225000, note: '' },
  { id: 'd0-34', name: 'REYNA MAULIDYA DARA JELITA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '09/12/2026', amount: 225000, note: '' },
  { id: 'd0-35', name: 'AHMAD ALWY MUSTOFA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '07/12/2026', amount: 225000, note: '' },
  { id: 'd0-36', name: 'MUHAMMAD ABDULLAH MUSTOFA', className: 'Dasar 0 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'd0-37', name: 'NAJMA MULAN SARISHA', className: 'Dasar 0 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'd0-38', name: 'MAFAZA HILYA BANAFSHA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '01/12/2026', amount: 225000, note: '' },
  { id: 'd0-39', name: 'HISYAM AL GHIFARI', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '02/12/2026', amount: 225000, note: 'naik kelas' },
  { id: 'd0-40', name: 'ARFADHIA', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '02/12/2026', amount: 225000, note: 'baru' },
  { id: 'd0-41', name: "MUHAMMAD KARIM AR' RAFIF", className: 'Dasar 0 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 200000, note: '- Rp.25.000' },
  { id: 'd0-42', name: 'NADA ADILAH', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 225000, note: 'baru' },
  { id: 'd0-43', name: 'CHRISYABIL ELVANO RUMI', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 225000, note: '' },
  { id: 'd0-44', name: 'IQBAL PUTRA ARMADANI', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 225000, note: 'baru' },
  { id: 'd0-45', name: 'AZKA MEGAN PRASETHIYO', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '08/12/2026', amount: 225000, note: 'baru' },
  { id: 'd0-46', name: 'SATRYO MANGKU ALAM', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '06/12/2026', amount: 225000, note: 'baru' },
  { id: 'd0-47', name: 'Kanaya Kafinza', className: 'Dasar 0 Rampal', status: 'LUNAS', date: '11/12/2026', amount: 225000, note: 'baru' },

  // ================= DASAR 1 RAMPAL (53) =================
  { id: 'd1-1', name: 'ADREENA SHAQUEENA SHANUM', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: 'OFF', amount: 0, note: 'OFF - DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-2', name: 'AISYAH TSAMIRA HURI', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: 'OFF', amount: 0, note: 'OFF - SEPTEMBER OKTOBER DAN DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-3', name: 'AL FATIH ROSYID HARDIKO', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-4', name: 'ALEXA YUDHISTIRA ALWAN QUDDUS', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '01/12/2026', amount: 250000, note: '' },
  { id: 'd1-5', name: 'ANANDA SHAQEENA HUMIROH', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-6', name: 'ANINDYA INARA PRAMESWARI', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '11/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-7', name: 'ARISHA SHAKAYLA NABILA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-8', name: 'ARJUNA RAIHAN AL FARIDZI', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'SEPTEMBER DAN DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-9', name: 'ARSYILA MAULIDA AURA YASIN', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-10', name: 'ARYASATYA RADITYA WIJAYA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-11', name: 'ASYRAF ZAFRAN ALMUSTOFA', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '06/12/2026', amount: 250000, note: '' },
  { id: 'd1-12', name: 'ATHAYA NUR ALFAEZA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-13', name: 'AURA AZZAHRA TRI CAHYANTI', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '02/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-14', name: 'AVYANNA ZOELLA DARMAWAN', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '03/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-15', name: 'AZKA BAIHAQI RAMADHAN', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-16', name: 'AZKARADIPTA ADIPRABU DEWANGGA PAMUNGKAS', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '30/10/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-17', name: 'AZZAM DZULQARNAIN HARDIKO', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 250000, note: '' },
  { id: 'd1-18', name: 'DENJUNA DIRJA AL GHIFARI', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-19', name: 'DYANDRA MELATI PUTRI', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '06/12/2026', amount: 250000, note: '' },
  { id: 'd1-20', name: 'ELSA AZKIYA', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-21', name: 'FAHREZA TRISNATHAN MAULANA', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-22', name: 'FAREZA KHALID AL FATA', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-23', name: 'FATIH ABYASA MUAZZAM', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-24', name: 'GISHELLA PARAMITHA FERIANTO', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '07/12/2026', amount: 250000, note: '' },
  { id: 'd1-25', name: 'KAVIN RIO ARDANA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: 'OFF', amount: 0, note: 'OFF - DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-26', name: 'KEITH ALVAROSENO ANDERIO', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '11/12/2026', amount: 250000, note: '' },
  { id: 'd1-27', name: 'MAULANA MAQDUM ALKAAFI', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '08/12/2026', amount: 250000, note: '' },
  { id: 'd1-28', name: 'MOHAMAD FAHRI JAILANI', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 250000, note: '' },
  { id: 'd1-29', name: 'MUHAMMAD AL FATIH', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-30', name: 'MUHAMMAD AZRIL FAUZAN RASHYA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-31', name: 'MUHAMMAD HUSEIN ALAUNA R', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-32', name: 'MUHAMMAD KENZO MAULANA CHANDRA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-33', name: 'NAUFAL KHAIRUL KAMIL', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'SEPTEMBER DAN DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-34', name: 'NAURA KHANZA ALMAHYRA', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '06/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-35', name: 'NI PUTU ESHAL KAMANIYA PUTRI ARYA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'SEPTEMBER OKTOBER NOVEMBER DAN DESEMBER BELUM ADA PEMBAYARAN' },
  { id: 'd1-36', name: 'NINO RAFANDRA PUTRA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'OKTOBER NOVEMBER DAN DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-37', name: 'NOVINA PARAMITHA FERIANTO', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '07/12/2026', amount: 250000, note: '' },
  { id: 'd1-38', name: 'NUR AZZAHRA WIDYA KARTIKA', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '12/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER DAN DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-39', name: 'PAMUNGKAS ABRAHAM SAMUDERA', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '15/10/2026', amount: 250000, note: '' },
  { id: 'd1-40', name: 'RACHEL DANIELA APRILIA ALBERTUS', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'SEPTEMBER OKTOBER DAN DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-41', name: 'SAIRA LABIBAH ATTAYA PUTRI', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'SEPTEMBER OKTOBER NOVEMBER DAN DESEMBER BELUM ADA PEMBAYARAN' },
  { id: 'd1-42', name: 'TARFIEL DUDI PARGATA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: 'OFF', amount: 0, note: 'OFF' },
  { id: 'd1-43', name: 'VARISHA NUR DEWI A', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-44', name: 'ZHAFRAN YAFIQ HAMZAH', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 250000, note: 'OKTOBER DAN NOVEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-45', name: 'AQUEENARA AZMI GANTARI', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'SEPTEMBER OKTOBER NOVEMBER DAN DESEMBER BELUM ADA PEMBAYARAN' },
  { id: 'd1-46', name: 'QUIN CAGIVA BUNGARANIA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-47', name: 'MUHAMMAD BIMA SAKTI AL-KAHFI', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '27/11/2026', amount: 250000, note: '' },
  { id: 'd1-48', name: 'Saladin Buana Putra', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 250000, note: '' },
  { id: 'd1-49', name: 'Damar Gesang Mandallasena', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 250000, note: 'SEPTEMBER OKTOBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-50', name: 'Fahreza Trisnathan Maulana (Baru Naik)', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '', amount: 250000, note: 'baru naik' },
  { id: 'd1-51', name: 'HALIMATUSSADIYA', className: 'Dasar 1 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd1-52', name: 'AHMAD BRAIDEN RYUU ABDILLAH (Baru Naik)', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '', amount: 250000, note: 'baru naik' },
  { id: 'd1-53', name: 'MUHAMMAD BENTANG BUANA (Baru Naik)', className: 'Dasar 1 Rampal', status: 'LUNAS', date: '', amount: 250000, note: 'baru naik' },

  // ================= DASAR 2 RAMPAL (43) =================
  { id: 'd2-1', name: 'ABIZAR ALKASYAFANI AZKA', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 275000, note: '' },
  { id: 'd2-2', name: 'ALIFI BELVIRA NIZMI SUSANTO', className: 'Dasar 2 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'BARU NAIK KELAS' },
  { id: 'd2-3', name: 'AQILA RAYSHA PUTRI', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '01/12/2026', amount: 275000, note: '' },
  { id: 'd2-4', name: 'AQUEENARA AZMI GANTARI', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '02/12/2026', amount: 275000, note: '' },
  { id: 'd2-5', name: 'ARJUNA AHMAD FAHRUDDIN', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '08/11/2026', amount: 275000, note: '' },
  { id: 'd2-6', name: 'ARSHAKA RAAFID PRASETYO', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 275000, note: 'iuran 25.000' },
  { id: 'd2-7', name: 'ARSYA GHANI ABDILLAH', className: 'Dasar 2 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd2-8', name: 'AZKA REYNAND UTOMO', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 275000, note: '' },
  { id: 'd2-9', name: 'BANICCA SHAQUEEN ZAENI', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '28/11/2026', amount: 275000, note: '' },
  { id: 'd2-10', name: 'BHISMA RAJENDRA ARDIYANSYAH', className: 'Dasar 2 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'DESEMBER BELUM ADA PEMBAYARAN SPP' },
  { id: 'd2-11', name: 'DAMAR PRADIPTA HIDAYAT', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '01/12/2026', amount: 275000, note: '' },
  { id: 'd2-12', name: 'DZAKY DIANDRA AHZAFANI', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '02/12/2026', amount: 275000, note: '' },
  { id: 'd2-13', name: "ELIVIA THAHAYA SYA'BANA", className: 'Dasar 2 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 275000, note: '' },
  { id: 'd2-14', name: 'FIRMAN MORI AZKA ATHAYA', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '12/12/2026', amount: 275000, note: '' },
  { id: 'd2-15', name: 'GILBERT AKWILA LAKE', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 275000, note: '' },
  { id: 'd2-16', name: 'JENITRA LASHIRA', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '26/11/2026', amount: 275000, note: '' },
  { id: 'd2-17', name: 'KAYSA JEEHAN AZZAHRA', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '06/12/2026', amount: 275000, note: '' },
  { id: 'd2-18', name: 'KINZA ATHAREDYA', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 275000, note: '' },
  { id: 'd2-19', name: 'LAUTA NALA PUTRI', className: 'Dasar 2 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'NOVEMBER DESEMBER BELUM ADA PEMBAYRAN' },
  { id: 'd2-20', name: 'M RAFLY ALFIANSYAH', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 275000, note: 'NOV n Des' },
  { id: 'd2-21', name: 'MARCELLO AGSEL FITRAHZUARDY', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '03/12/2026', amount: 275000, note: '' },
  { id: 'd2-22', name: 'MOCH. ADITYA ALVARO ARMACETTA', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '04/12/2026', amount: 275000, note: '' },
  { id: 'd2-23', name: 'MUCHAMMAD DHOIFFURAHMAN PUTRA ANWAR', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '01/12/2026', amount: 275000, note: '' },
  { id: 'd2-24', name: 'MUHAMMAD AZKA GIBRAN PRASETIYO', className: 'Dasar 2 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'd2-25', name: 'MUHAMMAD EMIR AMSYAR', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '26/11/2026', amount: 275000, note: '' },
  { id: 'd2-26', name: 'MUHAMMAD GANI PAWITRA', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 275000, note: '' },
  { id: 'd2-27', name: 'MUHAMMAD ISA AL-MASIH FAHRIZAL', className: 'Dasar 2 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'NOVEMBER DESEMBER BELUM ADA PEMBAYARAN' },
  { id: 'd2-28', name: 'MUHAMMAD MUSA FAHRIZAL', className: 'Dasar 2 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'NOVEMBER DESEMBER BELUM ADA PEMBAYARAN' },
  { id: 'd2-29', name: 'MUHAMMAD ZAFRAN JOVIANSYAH', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '09/12/2026', amount: 275000, note: '' },
  { id: 'd2-30', name: 'MUHAMMAD ZAIDAN AZKA IBRAHIM PUTRA ANWAR', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '01/12/2026', amount: 275000, note: '' },
  { id: 'd2-31', name: 'NABILA SALFINA WULANSARI', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 206500, note: 'CUTI' },
  { id: 'd2-32', name: 'NADHIRA AULIA ALFADI', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '01/12/2026', amount: 275000, note: '' },
  { id: 'd2-33', name: 'NAYLA YUVITA AZZAHRA', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '12/12/2026', amount: 275000, note: '' },
  { id: 'd2-34', name: 'NINO RAFANDRA PUTRA', className: 'Dasar 2 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'BELUM ADA PEMBAYARAN' },
  { id: 'd2-35', name: 'QIANO ARSHAKA KURNIAWAN', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 275000, note: '' },
  { id: 'd2-36', name: 'RAFANDRA AQLAN AS SOFYAN', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '08/12/2026', amount: 275000, note: '' },
  { id: 'd2-37', name: 'RIZKA ATHAWIDYA BHASKORO', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 275000, note: '' },
  { id: 'd2-38', name: 'SALWA SYAFIYULLAH RAMADHAN', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '02/12/2026', amount: 275000, note: '' },
  { id: 'd2-39', name: 'SHAQIA ALMAHYRA GATIKTA', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 275000, note: '' },
  { id: 'd2-40', name: 'SHEFKI ELZHAR IBRAHIM', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '06/12/2026', amount: 275000, note: '' },
  { id: 'd2-41', name: 'TRI RAFI GATRA WIRA YUDA', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '05/12/2026', amount: 275000, note: '' },
  { id: 'd2-42', name: 'WIGATA RAFA', className: 'Dasar 2 Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: 'BELUM ADA PEMBAYARAN' },
  { id: 'd2-43', name: 'ZAHRA MALIKA KYAN ARAFAH', className: 'Dasar 2 Rampal', status: 'LUNAS', date: '10/12/2026', amount: 275000, note: '' },

  // ================= PEMULA RAMPAL (19) =================
  { id: 'pm-1', name: 'ADHYASTHA ADELIO ALFAHRIZI', className: 'Pemula Rampal', status: 'LUNAS', date: '05/12/2026', amount: 300000, note: '' },
  { id: 'pm-2', name: 'ALVEERA NAYLA SALSABILA PRASETIYO', className: 'Pemula Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pm-3', name: 'AQUINO PUTRA BAKTI GUNAWAN', className: 'Pemula Rampal', status: 'LUNAS', date: '01/12/2026', amount: 300000, note: '' },
  { id: 'pm-4', name: 'BERNICE BUTSAINAH CASILDA', className: 'Pemula Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pm-5', name: 'CLARISSA VEGA ARDIYANSYAH', className: 'Pemula Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pm-6', name: 'FAHRANI RIZQYA HAVIYANI', className: 'Pemula Rampal', status: 'LUNAS', date: '04/12/2026', amount: 300000, note: '' },
  { id: 'pm-7', name: 'FAQIH AZKA PUTRA DARMAWAN', className: 'Pemula Rampal', status: 'LUNAS', date: '23/11/2026', amount: 300000, note: '' },
  { id: 'pm-8', name: 'GEDE DEWA ARYA MAHESWARA', className: 'Pemula Rampal', status: 'LUNAS', date: '01/12/2026', amount: 300000, note: '' },
  { id: 'pm-9', name: 'LAVERO AGSEL RAMADHAN', className: 'Pemula Rampal', status: 'LUNAS', date: '03/12/2026', amount: 300000, note: '' },
  { id: 'pm-10', name: 'M. NABIL ALFARIZQI WIDODO', className: 'Pemula Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pm-11', name: 'MUHAMMAD ABRISAM RAFA HAMIZAN', className: 'Pemula Rampal', status: 'LUNAS', date: '04/12/2026', amount: 300000, note: '' },
  { id: 'pm-12', name: 'MUHAMMAD ALVINO ZAQHI PRASETIYO', className: 'Pemula Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pm-13', name: 'MUHAMMAD AZKA AL FATAHILLAH', className: 'Pemula Rampal', status: 'LUNAS', date: '10/12/2026', amount: 300000, note: '' },
  { id: 'pm-14', name: 'MUHAMMAD ISMAIL FAHRIZAL', className: 'Pemula Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pm-15', name: 'MUHAMMAD RIZKY DHIKA PRADIPTA', className: 'Pemula Rampal', status: 'LUNAS', date: '04/12/2026', amount: 300000, note: '' },
  { id: 'pm-16', name: 'MUHAMMAD SULAIMAN FAHRIZAL', className: 'Pemula Rampal', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pm-17', name: 'NABILA YUVITA AZZAHRA', className: 'Pemula Rampal', status: 'LUNAS', date: '12/12/2026', amount: 300000, note: '' },
  { id: 'pm-18', name: 'WINONA IXCHEL DIALEANDRA', className: 'Pemula Rampal', status: 'LUNAS', date: '09/12/2026', amount: 300000, note: '' },
  { id: 'pm-19', name: 'MUHAMMAD ASSEGAF', className: 'Pemula Rampal', status: 'LUNAS', date: '05/12/2025', amount: 300000, note: '' },

  // ================= PRAPRES (26) =================
  { id: 'pp-1', name: 'Tristan Fauzan Andyatama', className: 'Prapres', status: 'LUNAS', date: '12/12/2026', amount: 350000, note: 'Cash' },
  { id: 'pp-2', name: 'Danendra Arka S', className: 'Prapres', status: 'LUNAS', date: '12/12/2026', amount: 350000, note: 'Cash' },
  { id: 'pp-3', name: 'Ezio Chandra Agustav', className: 'Prapres', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pp-4', name: 'MUHAMMAD ALVINO ZAQHI P.', className: 'Prapres', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pp-5', name: 'Rahelliza Avira Windria B', className: 'Prapres', status: 'LUNAS', date: '01/12/2026', amount: 350000, note: '' },
  { id: 'pp-6', name: 'Keishafa Al Khansa S.', className: 'Prapres', status: 'LUNAS', date: '09/12/2026', amount: 350000, note: '' },
  { id: 'pp-7', name: 'Chyka Nashya Putri S', className: 'Prapres', status: 'LUNAS', date: '02/12/2026', amount: 350000, note: '' },
  { id: 'pp-8', name: 'Ahmad Albani And', className: 'Prapres', status: 'LUNAS', date: '07/12/2026', amount: 350000, note: '' },
  { id: 'pp-9', name: 'Joenior Anindyto Ozora', className: 'Prapres', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pp-10', name: 'Raisa Humaira Wange S', className: 'Prapres', status: 'LUNAS', date: '01/12/2026', amount: 350000, note: '' },
  { id: 'pp-11', name: 'Ibnu Arkananta', className: 'Prapres', status: 'LUNAS', date: '02/12/2026', amount: 350000, note: 'Pengurus' },
  { id: 'pp-12', name: 'Radinka Inesta', className: 'Prapres', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pp-13', name: 'Ferdinand anugrah sugiarto', className: 'Prapres', status: 'LUNAS', date: '12/12/2026', amount: 350000, note: '' },
  { id: 'pp-14', name: 'Almira Zaskia Kirana Putri', className: 'Prapres', status: 'LUNAS', date: '04/12/2026', amount: 350000, note: '' },
  { id: 'pp-15', name: 'Elsa Geovani Fariza Wibowo', className: 'Prapres', status: 'LUNAS', date: '04/12/2026', amount: 350000, note: '' },
  { id: 'pp-16', name: 'M. Risang Alfatih', className: 'Prapres', status: 'LUNAS', date: '12/01/2026', amount: 350000, note: '' },
  { id: 'pp-17', name: 'Kenzi Adirajada Prayogi', className: 'Prapres', status: 'LUNAS', date: '03/12/2026', amount: 350000, note: '' },
  { id: 'pp-18', name: 'Abizar Malikil Hisyam', className: 'Prapres', status: 'LUNAS', date: '03/12/2026', amount: 350000, note: '' },
  { id: 'pp-19', name: 'M. Revalleo Ashari', className: 'Prapres', status: 'LUNAS', date: '05/12/2026', amount: 350000, note: '' },
  { id: 'pp-20', name: 'Afwan Maulana Azidan', className: 'Prapres', status: 'LUNAS', date: '04/12/2026', amount: 350000, note: '' },
  { id: 'pp-21', name: 'Zakaria Bismawarna', className: 'Prapres', status: 'LUNAS', date: '04/12/2026', amount: 350000, note: '' },
  { id: 'pp-22', name: 'Muhammad Arka Alfaqih', className: 'Prapres', status: 'LUNAS', date: '08/12/2026', amount: 350000, note: 'Cash' },
  { id: 'pp-23', name: 'Gioborneo Tegar Bachtiar', className: 'Prapres', status: 'LUNAS', date: '02/12/2026', amount: 350000, note: '' },
  { id: 'pp-24', name: 'Marwah Hafiza Putri Ramadhani', className: 'Prapres', status: 'LUNAS', date: '27/11/2026', amount: 350000, note: '' },
  { id: 'pp-25', name: 'Muhammad Brian Pradipta', className: 'Prapres', status: 'LUNAS', date: '12/05/2026', amount: 350000, note: '' },
  { id: 'pp-26', name: 'AI NAYLA AYUNINDIYA', className: 'Prapres', status: 'LUNAS', date: '11/12/2026', amount: 350000, note: '' },

  // ================= PRESTASI 2026 (21) =================
  { id: 'pr-1', name: 'ANDHIKA DAISTYAJI PURWADI', className: 'Prestasi 2026', status: 'LUNAS', date: '01/12/2026', amount: 350000, note: '' },
  { id: 'pr-2', name: 'ABDUL KADIR MALIK SALAMPESSY', className: 'Prestasi 2026', status: 'LUNAS', date: '02/12/2026', amount: 350000, note: '' },
  { id: 'pr-3', name: 'AGASTYA PARAMAYOGA', className: 'Prestasi 2026', status: 'LUNAS', date: '10/11/2026', amount: 350000, note: 'Pengurus' },
  { id: 'pr-4', name: 'FITRAH FADILLAH SUBAGYO', className: 'Prestasi 2026', status: 'LUNAS', date: '05/12/2026', amount: 350000, note: 'Pengurus' },
  { id: 'pr-5', name: 'MUHAMAD ZIDAN ZUHRI', className: 'Prestasi 2026', status: 'LUNAS', date: '01/12/2026', amount: 350000, note: '' },
  { id: 'pr-6', name: 'JAVIER ADIBRATA GARUDA WIJAYA', className: 'Prestasi 2026', status: 'LUNAS', date: '02/12/2026', amount: 350000, note: 'Pengurus' },
  { id: 'pr-7', name: 'M. IFFAT NABIL JANUGROHO', className: 'Prestasi 2026', status: 'LUNAS', date: '01/12/2026', amount: 350000, note: '' },
  { id: 'pr-8', name: 'KALYCA AZKIYA LEILANI AHMAD', className: 'Prestasi 2026', status: 'LUNAS', date: '02/12/2029', amount: 350000, note: 'Pengurus' },
  { id: 'pr-9', name: 'EL SHAKIRA PUTRI AQEELA', className: 'Prestasi 2026', status: 'LUNAS', date: '10/12/2026', amount: 350000, note: 'Pengurus' },
  { id: 'pr-10', name: 'GISELLA PUTRI HADISTYA MAHESWARI', className: 'Prestasi 2026', status: 'LUNAS', date: '05/12/2026', amount: 350000, note: '' },
  { id: 'pr-11', name: 'AQILAH FIKRIYYAH ROBBANI', className: 'Prestasi 2026', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pr-12', name: 'SALPUNG PYANKA SALAMPESSY', className: 'Prestasi 2026', status: 'LUNAS', date: '02/12/2026', amount: 350000, note: '' },
  { id: 'pr-13', name: 'CHLOE DAFINA PUTRI', className: 'Prestasi 2026', status: 'LUNAS', date: '', amount: 350000, note: '' },
  { id: 'pr-14', name: 'NUR WANDA SALAMPESSY', className: 'Prestasi 2026', status: 'LUNAS', date: '02/12/2026', amount: 350000, note: '' },
  { id: 'pr-15', name: 'SADINA WIDYADHANA', className: 'Prestasi 2026', status: 'LUNAS', date: '07/12/2026', amount: 350000, note: '' },
  { id: 'pr-16', name: 'ELANG HARDJO UTOMO', className: 'Prestasi 2026', status: 'LUNAS', date: '27/11/2026', amount: 350000, note: '' },
  { id: 'pr-17', name: 'PRISCA JAYNA SOUMOKIL', className: 'Prestasi 2026', status: 'LUNAS', date: '02/12/2026', amount: 350000, note: 'Pengurus' },
  { id: 'pr-18', name: 'ALIF ZHAFRAN ZAHABI', className: 'Prestasi 2026', status: 'LUNAS', date: '31/10/2026', amount: 350000, note: 'Pengurus' },
  { id: 'pr-19', name: 'AHMAD GALIH SYARIF R', className: 'Prestasi 2026', status: 'LUNAS', date: '11/12/2026', amount: 350000, note: '' },
  { id: 'pr-20', name: 'TRISHA RATIFAH M', className: 'Prestasi 2026', status: 'LUNAS', date: '', amount: 350000, note: '' },
  { id: 'pr-21', name: 'GISELINA', className: 'Prestasi 2026', status: 'LUNAS', date: '01/12/2026', amount: 350000, note: '' },

  // ================= CABANG PAKISAJI (44) =================
  { id: 'pk-1', name: 'ABID AZZAM RAJENDRA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '09/12/2026', amount: 250000, note: '' },
  { id: 'pk-2', name: 'ADNAN AL ZAVAIR HARITSYA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '02/12/2026', amount: 0, note: 'Cek nominal di PDF (kosong)' },
  { id: 'pk-3', name: 'AESHA HIROMI SALSABILA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '02/12/2026', amount: 150000, note: '' },
  { id: 'pk-4', name: 'ALFAEZEL AZFAR RAZKY RAHMAN', className: 'Cabang Pakisaji', status: 'LUNAS', date: '30/11/2026', amount: 250000, note: '' },
  { id: 'pk-5', name: 'ANDHARU BIANTARA HASTAMA', className: 'Cabang Pakisaji', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pk-6', name: 'ARKHANZA PUTRA DYANDRA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '26/11/2026', amount: 250000, note: '' },
  { id: 'pk-7', name: 'ASHALINA SAFA MALAIKA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '11/12/2026', amount: 250000, note: '' },
  { id: 'pk-8', name: 'DAVIRA ARSHINTA KIRANIA PRATISTA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '05/12/2026', amount: 250000, note: '' },
  { id: 'pk-9', name: 'DEVANDRA ATHARRAZKA WIJAYA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '01/12/2026', amount: 115000, note: '' },
  { id: 'pk-10', name: 'FARZANA NASYAUQI ELYSIA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '01/12/2026', amount: 250000, note: '' },
  { id: 'pk-11', name: 'FATHAN AKBAR AL GHIFARI', className: 'Cabang Pakisaji', status: 'LUNAS', date: '01/12/2026', amount: 250000, note: '' },
  { id: 'pk-12', name: 'FLONATTA SHIDQIE ADIVIA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '01/12/2026', amount: 225000, note: '' },
  { id: 'pk-13', name: 'GAYATRI SEKAR TANJUNG MURAKABI', className: 'Cabang Pakisaji', status: 'LUNAS', date: '07/12/2026', amount: 250000, note: '' },
  { id: 'pk-14', name: 'GEVARIEL ANDREAS SUWANTO', className: 'Cabang Pakisaji', status: 'LUNAS', date: '04/12/2026', amount: 250000, note: '' },
  { id: 'pk-15', name: 'HAMIZAN AHMAD AL FATIH', className: 'Cabang Pakisaji', status: 'LUNAS', date: '05/12/2026', amount: 250000, note: '' },
  { id: 'pk-16', name: 'IVANNA MAE AYUDISHA WIJAYA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '10/12/2026', amount: 225000, note: '' },
  { id: 'pk-17', name: 'IZZ ABINAYA ALTAF A', className: 'Cabang Pakisaji', status: 'LUNAS', date: '05/12/2026', amount: 250000, note: '' },
  { id: 'pk-18', name: 'KARTIKA SUCI HAYUNINGRAT', className: 'Cabang Pakisaji', status: 'LUNAS', date: '05/12/2026', amount: 250000, note: '' },
  { id: 'pk-19', name: 'KENZI KAIVAN AL GHIFARI', className: 'Cabang Pakisaji', status: 'LUNAS', date: '02/12/2026', amount: 150000, note: '' },
  { id: 'pk-20', name: 'LANIKA ALTHAFUNNISA WIJAYA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '01/12/2026', amount: 125000, note: '' },
  { id: 'pk-21', name: 'LINGGA NUR T', className: 'Cabang Pakisaji', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pk-22', name: 'MAYRA ALOEHINTAN HAFIZ', className: 'Cabang Pakisaji', status: 'BELUM LUNAS', date: '', amount: 0, note: 'Cuti Sakit' },
  { id: 'pk-23', name: 'MUHAMMAD FAHRIZAL HAKIM', className: 'Cabang Pakisaji', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pk-24', name: 'MUHAMMAD GIBRAN ABIPUTRA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '05/12/2026', amount: 250000, note: '' },
  { id: 'pk-25', name: 'MUHAMMAD HAIDAR ALFATIH', className: 'Cabang Pakisaji', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pk-26', name: 'MUHAMMAD RIFKI PRAKOSO R', className: 'Cabang Pakisaji', status: 'LUNAS', date: '11/12/2026', amount: 0, note: 'Cek nominal di PDF (kosong)' },
  { id: 'pk-27', name: 'MUHAMMAD ZAFRAN ARYADZAKI', className: 'Cabang Pakisaji', status: 'LUNAS', date: '09/12/2026', amount: 250000, note: '' },
  { id: 'pk-28', name: 'NAYLA ZUHROTUN NAFISAH', className: 'Cabang Pakisaji', status: 'LUNAS', date: '13/12/2026', amount: 250000, note: '' },
  { id: 'pk-29', name: 'PRADIPTA BAJRA WICAKSONO', className: 'Cabang Pakisaji', status: 'LUNAS', date: '13/12/2026', amount: 250000, note: '' },
  { id: 'pk-30', name: 'QIANZHI PUTRI YUELIA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '29/11/2026', amount: 125000, note: '' },
  { id: 'pk-31', name: 'R. DARRENDRA PUTRA WAHYUDI', className: 'Cabang Pakisaji', status: 'LUNAS', date: '03/12/2026', amount: 250000, note: 'Tertulis 03/12/2027 di PDF' },
  { id: 'pk-32', name: 'SATRYA ALHALLAH BURHANUDIN', className: 'Cabang Pakisaji', status: 'LUNAS', date: '01/12/2026', amount: 250000, note: '' },
  { id: 'pk-33', name: 'TSANIA NUR ARIFIYANA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '26/11/2026', amount: 225000, note: '' },
  { id: 'pk-34', name: 'ZAHWA OCTAVIA PUTRI', className: 'Cabang Pakisaji', status: 'LUNAS', date: '12/2026', amount: 250000, note: 'Nama terpotong di PDF' },
  { id: 'pk-35', name: 'ZASKIA HAQ MECCA PUTRI', className: 'Cabang Pakisaji', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pk-36', name: 'ZIEDA ASYRAF A', className: 'Cabang Pakisaji', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pk-37', name: 'AQILLA JOVANKA', className: 'Cabang Pakisaji', status: 'LUNAS', date: '13/12/2026', amount: 25000, note: '' },
  { id: 'pk-38', name: 'KENZO NARARYA IRAWAN', className: 'Cabang Pakisaji', status: 'LUNAS', date: '02/12/2026', amount: 225000, note: 'Tertulis 02/12/2006 di PDF' },
  { id: 'pk-39', name: 'ASYIFA NINDYA PUTRI LAKSONO', className: 'Cabang Pakisaji', status: 'LUNAS', date: '03/12/2026', amount: 150000, note: '' },
  { id: 'pk-40', name: 'M. HARUN AR RASYID', className: 'Cabang Pakisaji', status: 'LUNAS', date: '05/12/2026', amount: 225000, note: '' },
  { id: 'pk-41', name: 'ATTAYA URIANINGTIARUM', className: 'Cabang Pakisaji', status: 'BELUM LUNAS', date: '', amount: 0, note: '' },
  { id: 'pk-42', name: 'FARHANA MUMTAZA SHIDOI', className: 'Cabang Pakisaji', status: 'LUNAS', date: '11/12/2026', amount: 225000, note: '' },
  { id: 'pk-43', name: 'GIBRAN DIJAN ALFARISQI', className: 'Cabang Pakisaji', status: 'LUNAS', date: '05/12/2026', amount: 225000, note: '' },
  { id: 'pk-44', name: 'MUHAMMAD HAFIZ RAMADHAN SETYAWAN', className: 'Cabang Pakisaji', status: 'LUNAS', date: '', amount: 0, note: 'Lunas+Pendaftaran (Cek nominal)' }
];

// Multi-Period State
let periodsDB = {};
let activeYear = '2026';
let activeMonth = '12';
let activeView = 'MONTHLY'; // 'MONTHLY' | 'YEARLY'
let selectedClass = 'ALL';
let searchQuery = '';
let statusFilter = 'ALL';

// Helpers
const getPeriodKey = (year = activeYear, month = activeMonth) => `${year}-${month}`;
const formatPeriodLabel = (key) => {
  const [y, m] = key.split('-');
  return `${MONTH_NAMES[m] || m} ${y}`;
};
const formatRupiah = (num) => 'Rp' + Number(num || 0).toLocaleString('id-ID');

function getNextPeriodKey(year, month, offset = 1) {
  let y = Number(year);
  let m = Number(month) + offset;
  while (m > 12) {
    m -= 12;
    y += 1;
  }
  return `${y}-${String(m).padStart(2, '0')}`;
}

function getTodayFormatted() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// =======================================================
// SINKRONISASI REAL-TIME FIREBASE FIRESTORE
// =======================================================
function saveDatabase() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(periodsDB));
  DB_DOC_REF.set({
    periods: periodsDB,
    updatedAt: new Date().toISOString()
  }).then(() => {
    console.log('Tersimpan real-time di Firebase Firestore');
  }).catch((err) => {
    console.error('Gagal menyimpan ke Cloud:', err);
  });
}

function loadDatabase() {
  // Tampilkan cache lokal sementara sambil menunggu respon server
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      periodsDB = JSON.parse(raw);
      renderAll();
    }
  } catch (e) {
    console.error('Error loading local cache:', e);
  }

  // Dengarkan perubahan secara real-time dari Firebase Firestore
  DB_DOC_REF.onSnapshot((doc) => {
    if (doc.exists && doc.data().periods) {
      periodsDB = doc.data().periods;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(periodsDB));
      renderAll();
    } else {
      // Jika Firestore masih kosong, unggah data awal PDF Desember 2026
      periodsDB = { '2026-12': JSON.parse(JSON.stringify(INITIAL_DEC_2026)) };
      saveDatabase();
      renderAll();
    }
  }, (err) => {
    console.error('Gagal terhubung ke Firestore:', err);
    if (Object.keys(periodsDB).length === 0) {
      periodsDB = { '2026-12': JSON.parse(JSON.stringify(INITIAL_DEC_2026)) };
      renderAll();
    }
  });
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;

  // Isi teks + garis countdown
  el.innerHTML = `
    <span class="relative z-10">${escapeHtml(msg)}</span>
    <span class="toast-countdown-bar"></span>
  `;

  // Restart animasi slide-in & countdown
  el.classList.remove('opacity-0', 'toast-show');
  void el.offsetWidth;
  el.classList.add('toast-show');

  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    el.classList.remove('toast-show');
    el.classList.add('opacity-0');
  }, 2800);
}

function getCurrentAthletes() {
  return periodsDB[getPeriodKey()] || null;
}

function getFilteredAthletes() {
  const list = getCurrentAthletes() || [];
  return list.filter(a => {
    const matchClass = selectedClass === 'ALL' || a.className === selectedClass;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch = !q || a.name.toLowerCase().includes(q) || (a.note && a.note.toLowerCase().includes(q));
    let matchStatus = true;
    if (statusFilter === 'LUNAS') matchStatus = a.status === 'LUNAS';
    else if (statusFilter === 'BELUM LUNAS') matchStatus = a.status === 'BELUM LUNAS';
    else if (statusFilter === 'OFF_CUTI') {
      const combined = `${a.date} ${a.note}`.toLowerCase();
      matchStatus = combined.includes('off') || combined.includes('cuti');
    }
    return matchClass && matchSearch && matchStatus;
  });
}

// Render KPIs & Class Breakdown
function renderSummary() {
  const list = getCurrentAthletes();
  const periodLabel = formatPeriodLabel(getPeriodKey());
  document.getElementById('periodStatusText').textContent = `Periode Aktif: ${periodLabel}`;
  document.getElementById('yearlyTabLabel').textContent = activeYear;

  if (!list) return;

  const scoped = selectedClass === 'ALL' ? list : list.filter(a => a.className === selectedClass);
  const total = scoped.length;
  const paidList = scoped.filter(a => a.status === 'LUNAS');
  const unpaidCount = total - paidList.length;
  const totalAmount = paidList.reduce((acc, cur) => acc + (Number(cur.amount) || 0), 0);
  const paidPct = total > 0 ? Math.round((paidList.length / total) * 100) : 0;

  document.getElementById('kpiTotalAthletes').textContent = total;
  document.getElementById('kpiScopeLabel').textContent = selectedClass === 'ALL' ? 'Semua Kelompok' : selectedClass;
  document.getElementById('kpiTotalCollected').textContent = formatRupiah(totalAmount);
  document.getElementById('kpiPeriodLabel').textContent = periodLabel;
  document.getElementById('kpiPaidCount').textContent = paidList.length;
  document.getElementById('kpiPaidPercent').textContent = `${paidPct}%`;
  document.getElementById('kpiUnpaidCount').textContent = unpaidCount;
  document.getElementById('kpiUnpaidPercent').textContent = `${100 - paidPct}%`;

  const grid = document.getElementById('classSummaryGrid');
  grid.innerHTML = CLASS_ORDER.map(cls => {
    const members = list.filter(a => a.className === cls);
    const paid = members.filter(a => a.status === 'LUNAS');
    const sum = paid.reduce((s, a) => s + (Number(a.amount) || 0), 0);
    const pct = members.length ? Math.round((paid.length / members.length) * 100) : 0;
    const isSelected = selectedClass === cls;

    return `
      <div data-pick-class="${cls}" class="cursor-pointer rounded-xl p-3 border transition ${isSelected ? 'border-sky-600 bg-sky-50/70 ring-1 ring-sky-500' : 'border-slate-200 hover:border-sky-300 bg-slate-50/50'}">
        <div class="flex items-center justify-between gap-1">
          <span class="font-bold text-xs sm:text-sm text-slate-800 truncate">${cls.replace(' Rampal', '').replace(' 2026', '')}</span>
          <span class="text-[11px] font-extrabold ${pct === 100 ? 'text-emerald-600' : 'text-sky-700'} shrink-0">${paid.length}/${members.length}</span>
        </div>
        <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden my-2">
          <div class="progress-shimmer h-full ${pct >= 75 ? 'bg-emerald-500' : pct >= 50 ? 'bg-sky-600' : 'bg-amber-500'} rounded-full transition-all" style="width: ${pct}%"></div>
        </div>
        <div class="flex items-center justify-between text-[11px] text-slate-500">
          <span class="font-semibold text-slate-700 truncate">${formatRupiah(sum)}</span>
          <div class="flex items-center gap-1 shrink-0">
            <button
              type="button"
              data-pdf-class="${cls}"
              data-pdf-mode="ALL"
              title="Download laporan lengkap ${cls}"
              class="px-1.5 py-0.5 rounded-md bg-sky-700 hover:bg-sky-800 text-white text-[10px] font-bold transition cursor-pointer"
            >
              PDF
            </button>
            <button
              type="button"
              data-pdf-class="${cls}"
              data-pdf-mode="UNPAID"
              title="Download khusus belum lunas ${cls}"
              class="px-1.5 py-0.5 rounded-md bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold transition cursor-pointer"
            >
              Belum
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('[data-pick-class]').forEach(card => {
    card.addEventListener('click', () => {
      const cls = card.getAttribute('data-pick-class');
      selectedClass = selectedClass === cls ? 'ALL' : cls;
      syncClassTabsUI();
      renderAll();
    });
  });

grid.querySelectorAll('[data-pdf-class]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const cls = btn.getAttribute('data-pdf-class');
      const mode = btn.getAttribute('data-pdf-mode') || 'ALL';
      generateClassReportPDF(cls, mode);
    });
  });

}

function syncClassTabsUI() {
  document.querySelectorAll('.class-tab').forEach(btn => {
    const isMatch = btn.getAttribute('data-class') === selectedClass;
    btn.className = isMatch
      ? 'class-tab active px-3.5 py-2 rounded-xl text-xs font-bold bg-sky-800 text-white shadow-sm transition whitespace-nowrap cursor-pointer'
      : 'class-tab px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition whitespace-nowrap cursor-pointer';
  });
}

function renderAthletesList() {
  const list = getCurrentAthletes();
  const emptyBanner = document.getElementById('emptyPeriodBanner');
  const monthlyContainer = document.getElementById('monthlyViewContainer');

  if (!list) {
    emptyBanner.classList.remove('hidden');
    monthlyContainer.classList.add('hidden');
    document.getElementById('emptyPeriodTitle').textContent = formatPeriodLabel(getPeriodKey());
    return;
  }

  emptyBanner.classList.add('hidden');
  monthlyContainer.classList.remove('hidden');

  const filtered = getFilteredAthletes();
  const tbody = document.getElementById('athleteTableBody');
  const mobileContainer = document.getElementById('athleteMobileCards');
  const emptyState = document.getElementById('emptyState');

  document.getElementById('tableFooterInfo').textContent = `Menampilkan ${filtered.length} dari ${list.length} atlet (${formatPeriodLabel(getPeriodKey())})`;

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    mobileContainer.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  // 1. Render Mobile Cards (< 768px)
  mobileContainer.innerHTML = filtered.map((a, idx) => {
    const isPaid = a.status === 'LUNAS';
    const isOff = `${a.date} ${a.note}`.toLowerCase().includes('off');
    const shortClass = a.className.replace(' Rampal', '').replace(' 2026', '');
    const delayMs = Math.min(idx, 12) * 80;

    return `
      <div data-id="${a.id}" style="animation-delay: ${delayMs}ms" class="stagger-item bg-white rounded-2xl p-3.5 border ${isPaid ? 'border-slate-200/90' : 'border-rose-200 bg-rose-50/15'} shadow-xs space-y-2.5">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[11px] font-bold text-slate-400">#${idx + 1}</span>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-50 text-sky-800 border border-sky-200/70">${escapeHtml(shortClass)}</span>
              ${isOff ? '<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">OFF</span>' : ''}
            </div>
            <h4 data-open-history="${escapeHtml(a.name)}" class="font-extrabold text-sm text-slate-900 hover:text-sky-700 mt-1 leading-snug break-words cursor-pointer underline decoration-slate-300 underline-offset-2">${escapeHtml(a.name)}</h4>          </div>
          <span class="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold ${isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
            <span class="w-1.5 h-1.5 rounded-full ${isPaid ? 'bg-emerald-500' : 'bg-rose-500'}"></span>
            ${isPaid ? 'LUNAS' : 'BELUM'}
          </span>
        </div>

        <div class="flex items-center justify-between text-xs bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
          <div>
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Nominal</span>
            <span class="font-extrabold ${isPaid ? 'text-emerald-700' : 'text-slate-400'}">${isPaid ? formatRupiah(a.amount) : 'Rp0'}</span>
          </div>
          <div class="text-right">
            <span class="text-slate-400 block text-[10px] uppercase font-bold">Tgl Bayar</span>
            <span class="font-semibold text-slate-700">${escapeHtml(a.date || '-')}</span>
          </div>
        </div>

        ${a.note ? `
          <div class="text-xs px-2.5 py-1.5 rounded-lg ${a.note.toLowerCase().includes('belum') ? 'bg-amber-50 text-amber-800 border border-amber-200/70 font-medium' : 'bg-slate-100 text-slate-600'}">
            ${escapeHtml(a.note)}
          </div>
        ` : ''}

        <div class="grid grid-cols-3 gap-2 pt-1">
          ${!isPaid ? `
            <button data-action="quick-pay" data-id="${a.id}" class="btn-touch col-span-1 py-2 px-2 bg-emerald-600 active:bg-emerald-700 text-white rounded-xl text-xs font-extrabold transition cursor-pointer">
              ✓ Lunas
            </button>
            <button data-action="wa" data-id="${a.id}" class="btn-touch col-span-1 py-2 px-2 bg-amber-100 active:bg-amber-200 text-amber-900 rounded-xl text-xs font-extrabold transition cursor-pointer">
              WA Tagih
            </button>
          ` : `
            <button data-action="quick-unpay" data-id="${a.id}" class="btn-touch col-span-1 py-2 px-2 bg-slate-100 active:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition cursor-pointer">
              Batal
            </button>
            <button data-action="pdf" data-id="${a.id}" class="btn-touch col-span-1 py-2 px-2 bg-sky-700 active:bg-sky-800 text-white rounded-xl text-xs font-extrabold transition cursor-pointer">
              PDF
            </button>
          `}
          <button data-action="edit" data-id="${a.id}" class="btn-touch col-span-1 py-2 px-2 bg-sky-100 active:bg-sky-200 text-sky-900 rounded-xl text-xs font-extrabold transition cursor-pointer">
            Edit
          </button>
        </div>
      </div>
    `;
  }).join('');

  // 2. Render Desktop Table (>= 768px)
  tbody.innerHTML = filtered.map((a, idx) => {
    const isPaid = a.status === 'LUNAS';
    const isOff = `${a.date} ${a.note}`.toLowerCase().includes('off');
    const delayMs = Math.min(idx, 12) * 80;

    return `
      <tr data-id="${a.id}" style="animation-delay: ${delayMs}ms" class="stagger-item hover:bg-sky-50/40 transition">
        <td class="py-3 px-4 text-center text-slate-400 font-medium">${idx + 1}</td>
        <td class="py-3 px-4 font-bold text-slate-900">
          <span data-open-history="${escapeHtml(a.name)}" class="cursor-pointer hover:text-sky-700 hover:underline underline-offset-2" title="Lihat riwayat pembayaran">${escapeHtml(a.name)}</span>
          ${isOff ? '<span class="ml-1.5 px-1.5 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 rounded">OFF</span>' : ''}
        </td>
        <td class="py-3 px-4">
          <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 whitespace-nowrap">${escapeHtml(a.className)}</span>
        </td>
        <td class="py-3 px-4">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold whitespace-nowrap ${isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
            <span class="w-1.5 h-1.5 rounded-full ${isPaid ? 'bg-emerald-500' : 'bg-rose-500'}"></span>
            ${isPaid ? 'LUNAS' : 'BELUM LUNAS'}
          </span>
        </td>
        <td class="py-3 px-4 font-semibold ${isPaid ? 'text-slate-900' : 'text-slate-400'} whitespace-nowrap">
          ${isPaid ? formatRupiah(a.amount) : 'Rp0'}
        </td>
        <td class="py-3 px-4 text-slate-600 whitespace-nowrap">${escapeHtml(a.date || '-')}</td>
        <td class="py-3 px-4 text-xs max-w-xs ${a.note && a.note.toLowerCase().includes('belum') ? 'text-amber-700 font-medium' : 'text-slate-500'}">
          ${escapeHtml(a.note || '-')}
        </td>
        <td class="py-3 px-4 text-right whitespace-nowrap">
          <div class="inline-flex items-center gap-1.5">
            ${!isPaid ? `
              <button data-action="quick-pay" data-id="${a.id}" class="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition cursor-pointer">
                Lunas
              </button>
              <button data-action="wa" data-id="${a.id}" class="px-2.5 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-lg text-xs font-bold transition cursor-pointer">
                WA
              </button>
            ` : `
              <button data-action="quick-unpay" data-id="${a.id}" class="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-semibold transition cursor-pointer">
                Batal
              </button>
              <button data-action="pdf" data-id="${a.id}" class="px-2.5 py-1.5 bg-sky-700 hover:bg-sky-800 text-white rounded-lg text-xs font-bold transition cursor-pointer">
                PDF
              </button>
            `}
            <button data-action="edit" data-id="${a.id}" class="px-2.5 py-1.5 bg-sky-100 hover:bg-sky-200 text-sky-800 rounded-lg text-xs font-bold transition cursor-pointer">
              Edit
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// Render Yearly Recap View
function renderYearlyRecap() {
  document.getElementById('yearlyHeadingYear').textContent = activeYear;
  document.getElementById('arrearsYearLabel').textContent = activeYear;

  let grandTotal = 0;
  const arrearsMap = {};

  const monthsHtml = Object.keys(MONTH_NAMES).sort().map(m => {
    const key = `${activeYear}-${m}`;
    const list = periodsDB[key];
    if (!list) {
      return `
        <div data-jump-month="${m}" class="cursor-pointer rounded-xl p-4 border border-dashed border-slate-200 bg-slate-50/50 hover:border-sky-400 transition flex items-center justify-between">
          <div>
            <span class="font-bold text-sm text-slate-500">${MONTH_NAMES[m]} ${activeYear}</span>
            <p class="text-xs text-slate-400 mt-0.5">Belum dibuka</p>
          </div>
          <span class="text-xs font-bold text-sky-700">Buka →</span>
        </div>
      `;
    }

    const paid = list.filter(a => a.status === 'LUNAS');
    const unpaid = list.filter(a => a.status !== 'LUNAS');
    const sum = paid.reduce((acc, a) => acc + (Number(a.amount) || 0), 0);
    grandTotal += sum;
    const pct = list.length ? Math.round((paid.length / list.length) * 100) : 0;

    unpaid.forEach(a => {
      const norm = a.name.trim().toUpperCase();
      if (!arrearsMap[norm]) {
        arrearsMap[norm] = { name: a.name, className: a.className, unpaidMonths: [] };
      }
      arrearsMap[norm].unpaidMonths.push(MONTH_NAMES[m]);
    });

    return `
      <div data-jump-month="${m}" class="cursor-pointer rounded-xl p-4 border border-slate-200 bg-white hover:border-sky-500 shadow-xs transition space-y-2">
        <div class="flex items-center justify-between">
          <span class="font-extrabold text-sm text-slate-900">${MONTH_NAMES[m]} ${activeYear}</span>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${pct >= 75 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">${paid.length}/${list.length} Lunas</span>
        </div>
        <p class="text-base font-extrabold text-emerald-700">${formatRupiah(sum)}</p>
        <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div class="h-full bg-emerald-500 rounded-full" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('yearlyGrandTotal').textContent = formatRupiah(grandTotal);
  const grid = document.getElementById('yearlyMonthsGrid');
  grid.innerHTML = monthsHtml;

  grid.querySelectorAll('[data-jump-month]').forEach(card => {
    card.addEventListener('click', () => {
      activeMonth = card.getAttribute('data-jump-month');
      document.getElementById('selectMonth').value = activeMonth;
      switchView('MONTHLY');
    });
  });

  const multiArrears = Object.values(arrearsMap)
    .filter(item => item.unpaidMonths.length > 1)
    .sort((a, b) => b.unpaidMonths.length - a.unpaidMonths.length);

  document.getElementById('multiArrearsCountBadge').textContent = `${multiArrears.length} Atlet`;
  const arrearsContainer = document.getElementById('multiArrearsList');
  if (multiArrears.length === 0) {
    arrearsContainer.innerHTML = `<p class="py-4 text-xs sm:text-sm text-slate-500">Belum ada atlet dengan tunggakan lebih dari 1 bulan pada tahun ${activeYear}.</p>`;
  } else {
    arrearsContainer.innerHTML = multiArrears.map(item => `
      <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
        <div>
          <p class="font-bold text-slate-900 text-sm">${escapeHtml(item.name)}</p>
          <p class="text-xs text-slate-500">${escapeHtml(item.className)}</p>
        </div>
        <div class="flex flex-wrap gap-1">
          ${item.unpaidMonths.map(mn => `<span class="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[11px] font-bold">${mn}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }
}

function switchView(view) {
  activeView = view;
  const btnM = document.getElementById('viewTabMonthly');
  const btnY = document.getElementById('viewTabYearly');
  const yearlyBox = document.getElementById('yearlyViewContainer');

  if (view === 'MONTHLY') {
    btnM.className = 'view-tab active flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-white text-sky-900 shadow-sm transition cursor-pointer';
    btnY.className = 'view-tab flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-sky-100 hover:bg-white/10 transition cursor-pointer';
    yearlyBox.classList.add('hidden');
    renderAll();
  } else {
    btnY.className = 'view-tab active flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-white text-sky-900 shadow-sm transition cursor-pointer';
    btnM.className = 'view-tab flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-sky-100 hover:bg-white/10 transition cursor-pointer';
    document.getElementById('monthlyViewContainer').classList.add('hidden');
    document.getElementById('emptyPeriodBanner').classList.add('hidden');
    yearlyBox.classList.remove('hidden');
    renderYearlyRecap();
  }
}

function renderAll() {
  renderSummary();
  if (activeView === 'MONTHLY') {
    renderAthletesList();
  } else {
    renderYearlyRecap();
  }
}

// =======================================================
// CETAK KUITANSI PDF OTOMATIS (jsPDF)
// =======================================================
function generateReceiptPDF(athlete) {
  if (!window.jspdf) {
    alert('Library PDF belum termuat. Pastikan koneksi internet aktif.');
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: [148, 105] });
  const periodLabel = formatPeriodLabel(getPeriodKey());
  const noKwitansi = `MSC/${activeYear}${activeMonth}/${athlete.id.toUpperCase()}`;

  doc.setFillColor(12, 74, 110);
  doc.rect(0, 0, 148, 22, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('MARABUNTA SWIMMING CLUB', 10, 11);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('BUKTI PEMBAYARAN SPP RESMI', 10, 16.5);
  doc.text(`No: ${noKwitansi}`, 138, 11, { align: 'right' });

  doc.setTextColor(30, 41, 59);
  doc.setFontSize(9);
  const startY = 34;
  const rows = [
    ['Telah terima dari', `: Orang Tua / Wali dari ${athlete.name}`],
    ['Kelompok / Kelas', `: ${athlete.className}`],
    ['Untuk Pembayaran', `: Iuran SPP Periode ${periodLabel}`],
    ['Tanggal Bayar', `: ${athlete.date || getTodayFormatted()}`],
    ['Keterangan', `: ${athlete.note || 'Lunas'}`]
  ];
  rows.forEach(([label, val], idx) => {
    doc.setFont('helvetica', 'bold');
    doc.text(label, 10, startY + idx * 8);
    doc.setFont('helvetica', 'normal');
    doc.text(val, 46, startY + idx * 8);
  });

  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(16, 185, 129);
  doc.roundedRect(10, 76, 65, 16, 2, 2, 'FD');
  doc.setTextColor(6, 95, 70);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('TOTAL DITERIMA:', 14, 82);
  doc.setFontSize(12);
  doc.text(formatRupiah(athlete.amount), 14, 89);

  doc.setTextColor(30, 41, 59);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text(`Malang, ${getTodayFormatted()}`, 112, 76, { align: 'center' });
  doc.setFont('helvetica', 'bold');
  doc.text('Pengurus / Bendahara', 112, 92, { align: 'center' });

  doc.save(`Kuitansi_SPP_${athlete.name.replace(/\s+/g, '_')}_${getPeriodKey()}.pdf`);
  showToast(`Kuitansi PDF ${athlete.name} diunduh!`);
}

// Event Delegation for Athlete Action Buttons (Mobile & Desktop)
function handleAthleteActionClick(e) {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const id = btn.getAttribute('data-id');
  const action = btn.getAttribute('data-action');
  const list = getCurrentAthletes();
  if (!list) return;
  const athlete = list.find(a => a.id === id);
  if (!athlete) return;

  if (action === 'quick-pay') {
    athlete.status = 'LUNAS';
    athlete.date = getTodayFormatted();
    athlete.amount = CLASS_FEES[athlete.className] || 250000;
    saveDatabase();
    renderAll();
    showToast(`✓ ${athlete.name} ditandai LUNAS`);
  } else if (action === 'quick-unpay') {
    athlete.status = 'BELUM LUNAS';
    athlete.date = '';
    athlete.amount = 0;
    saveDatabase();
    renderAll();
    showToast(`Status ${athlete.name} dikembalikan ke BELUM LUNAS`);
  } else if (action === 'edit') {
    openAthleteModal(athlete);
  } else if (action === 'wa') {
    openWaModal(athlete);
  } else if (action === 'pdf') {
    generateReceiptPDF(athlete);
  }
}

document.getElementById('athleteTableBody').addEventListener('click', handleAthleteActionClick);
document.getElementById('athleteMobileCards').addEventListener('click', handleAthleteActionClick);

// Add / Edit Modal Logic
const athleteModal = document.getElementById('athleteModal');
function openAthleteModal(athlete = null) {
  document.getElementById('modalTitle').textContent = athlete ? 'Edit Pembayaran SPP' : `Tambah Atlet (${formatPeriodLabel(getPeriodKey())})`;
  document.getElementById('editId').value = athlete ? athlete.id : '';
  document.getElementById('inputName').value = athlete ? athlete.name : '';
  document.getElementById('inputClass').value = athlete ? athlete.className : (selectedClass !== 'ALL' ? selectedClass : 'Dasar 0 Rampal');
  document.getElementById('inputStatus').value = athlete ? athlete.status : 'BELUM LUNAS';
  document.getElementById('inputAmount').value = athlete ? athlete.amount : 0;
  document.getElementById('inputDate').value = athlete ? athlete.date : '';
  document.getElementById('inputNote').value = athlete ? athlete.note : '';
  document.getElementById('btnDeleteAthlete').classList.toggle('hidden', !athlete);
  const extraEl = document.getElementById('inputExtraMonths');
    if (extraEl) extraEl.value = '0';
  athleteModal.classList.remove('hidden');
  athleteModal.classList.add('flex');
}

function closeAthleteModal() {
  athleteModal.classList.add('hidden');
  athleteModal.classList.remove('flex');
}

document.getElementById('btnPromoteClass').addEventListener('click', () => {
  const clsSelect = document.getElementById('inputClass');
  const idx = CLASS_ORDER.indexOf(clsSelect.value);
  if (idx >= 0 && idx < CLASS_ORDER.length - 1) {
    const nextCls = CLASS_ORDER[idx + 1];
    clsSelect.value = nextCls;
    if (document.getElementById('inputStatus').value === 'LUNAS') {
      document.getElementById('inputAmount').value = CLASS_FEES[nextCls] || 250000;
    }
    const noteEl = document.getElementById('inputNote');
    if (!noteEl.value.toLowerCase().includes('naik')) {
      noteEl.value = noteEl.value ? `${noteEl.value} | Naik ke ${nextCls}` : `Naik ke ${nextCls}`;
    }
    showToast(`Dinaikkan ke ${nextCls}`);
  } else {
    showToast('Atlet sudah berada di kelas tertinggi');
  }
});

document.getElementById('inputStatus').addEventListener('change', (e) => {
  const cls = document.getElementById('inputClass').value;
  if (e.target.value === 'LUNAS') {
    if (!Number(document.getElementById('inputAmount').value)) {
      document.getElementById('inputAmount').value = CLASS_FEES[cls] || 250000;
    }
    if (!document.getElementById('inputDate').value) {
      document.getElementById('inputDate').value = getTodayFormatted();
    }
  } else {
    document.getElementById('inputAmount').value = 0;
    document.getElementById('inputDate').value = '';
  }
});

document.getElementById('athleteForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const list = getCurrentAthletes();
  if (!list) return;

  const id = document.getElementById('editId').value;
  const extraMonths = Number(document.getElementById('inputExtraMonths')?.value || 0);
  const payload = {
    name: document.getElementById('inputName').value.trim(),
    className: document.getElementById('inputClass').value,
    status: document.getElementById('inputStatus').value,
    amount: Number(document.getElementById('inputAmount').value) || 0,
    date: document.getElementById('inputDate').value.trim(),
    method: document.getElementById('inputMethod').value || '',
    note: document.getElementById('inputNote').value.trim()
  };

  let targetId = id;
  if (id) {
    const idx = list.findIndex(a => a.id === id);
    if (idx !== -1) list[idx] = { ...list[idx], ...payload };
  } else {
    targetId = 'custom-' + Date.now();
    list.unshift({ id: targetId, ...payload });
  }

  // Jika memilih bayar beberapa bulan sekaligus & status LUNAS
  let appliedMonths = 1;
  if (payload.status === 'LUNAS' && extraMonths > 0) {
    const sourceList = list;
    const baseNameNorm = payload.name.toUpperCase();
    const baseLabel = formatPeriodLabel(getPeriodKey());

    for (let i = 1; i <= extraMonths; i++) {
      const nextKey = getNextPeriodKey(activeYear, activeMonth, i);

      // Jika bulan berikutnya belum ada, buat otomatis dari daftar bulan aktif
      if (!periodsDB[nextKey]) {
        periodsDB[nextKey] = sourceList.map((a, index) => ({
          id: `${nextKey}-${index}-${Date.now()}-${i}`,
          name: a.name,
          className: a.className,
          status: 'BELUM LUNAS',
          date: '',
          amount: 0,
          note: ''
        }));
      }

      const nextList = periodsDB[nextKey];
      const existing = nextList.find(a => a.name.trim().toUpperCase() === baseNameNorm);
      const multiNote = payload.note
        ? `${payload.note} | Lunas di muka (${baseLabel})`
        : `Lunas di muka (${baseLabel})`;

      if (existing) {
        existing.className = payload.className;
        existing.status = 'LUNAS';
        existing.amount = payload.amount || CLASS_FEES[payload.className] || 250000;
        existing.date = payload.date || getTodayFormatted();
        existing.method = payload.method;
        existing.note = multiNote;
      } else {
        nextList.unshift({
          id: `custom-${nextKey}-${Date.now()}-${i}`,
          name: payload.name,
          className: payload.className,
          status: 'LUNAS',
          amount: payload.amount || CLASS_FEES[payload.className] || 250000,
          date: payload.date || getTodayFormatted(),
          method: payload.method,
          note: multiNote
        });
      }
      appliedMonths++;
    }
  }

  saveDatabase();
  closeAthleteModal();
  renderAll();
  flashUpdatedRow(targetId);

  if (appliedMonths > 1) {
    showToast(`✓ ${payload.name} ditandai LUNAS untuk ${appliedMonths} bulan sekaligus!`);
  } else {
    showToast(id ? 'Data atlet diperbarui' : 'Atlet baru ditambahkan');
  }
});

document.getElementById('btnDeleteAthlete').addEventListener('click', () => {
  const id = document.getElementById('editId').value;
  const list = getCurrentAthletes();
  if (!id || !list) return;
  const target = list.find(a => a.id === id);
  openDeleteConfirmModal({
    title: 'Hapus Atlet?',
    desc: `Hapus "${target ? target.name : 'atlet ini'}" dari periode ${formatPeriodLabel(getPeriodKey())}?`,
    onConfirm: () => {
      periodsDB[getPeriodKey()] = list.filter(a => a.id !== id);
      saveDatabase();
      closeAthleteModal();
      renderAll();
      showToast('Atlet dihapus dari bulan ini');
    }
  });
});

// WhatsApp Modal Logic
const waModal = document.getElementById('waModal');
function openWaModal(athlete) {
  const fee = formatRupiah(CLASS_FEES[athlete.className] || 250000);
  const periodLabel = formatPeriodLabel(getPeriodKey());
  const extraNote = athlete.note ? `\nCatatan administrasi: *${athlete.note}*` : '';
  const msg = `Halo Bapak/Ibu Orang Tua/Wali dari *${athlete.name}*,\n\nKami dari Pengurus *Marabunta Swimming Club* menginformasikan bahwa iuran SPP untuk kelompok *${athlete.className}* periode *${periodLabel}* sebesar *${fee}* tercatat *BELUM LUNAS*.${extraNote}\n\nMohon konfirmasi apabila sudah melakukan pembayaran. Terima kasih atas perhatian dan kerja samanya.`;
  document.getElementById('waMessageText').value = msg;
  document.getElementById('btnOpenWaLink').href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  waModal.classList.remove('hidden');
  waModal.classList.add('flex');
}

document.getElementById('waMessageText').addEventListener('input', (e) => {
  document.getElementById('btnOpenWaLink').href = `https://wa.me/?text=${encodeURIComponent(e.target.value)}`;
});

document.getElementById('btnCopyWa').addEventListener('click', () => {
  navigator.clipboard.writeText(document.getElementById('waMessageText').value);
  showToast('Pesan WhatsApp berhasil disalin!');
});

// Rollover Modal Logic
const rolloverModal = document.getElementById('rolloverModal');
function openRolloverModal() {
  const keys = Object.keys(periodsDB).sort();
  const srcSelect = document.getElementById('rolloverSourcePeriod');
  srcSelect.innerHTML = keys.map(k => `<option value="${k}" ${k === keys[keys.length - 1] ? 'selected' : ''}>${formatPeriodLabel(k)} (${periodsDB[k].length} Atlet)</option>`).join('');

  const latest = keys[keys.length - 1] || '2026-12';
  let [ly, lm] = latest.split('-').map(Number);
  lm += 1;
  if (lm > 12) { lm = 1; ly += 1; }
  document.getElementById('rolloverTargetMonth').value = String(lm).padStart(2, '0');
  document.getElementById('rolloverTargetYear').value = String(Math.min(ly, 2030));

  rolloverModal.classList.remove('hidden');
  rolloverModal.classList.add('flex');
}

function closeRolloverModal() {
  rolloverModal.classList.add('hidden');
  rolloverModal.classList.remove('flex');
}

document.getElementById('btnConfirmRollover').addEventListener('click', () => {
  const srcKey = document.getElementById('rolloverSourcePeriod').value;
  const targetM = document.getElementById('rolloverTargetMonth').value;
  const targetY = document.getElementById('rolloverTargetYear').value;
  const targetKey = `${targetY}-${targetM}`;
  const carryUnpaid = document.getElementById('rolloverCarryUnpaid').checked;
  const excludeOff = document.getElementById('rolloverExcludeOff').checked;

  if (srcKey === targetKey) {
    alert('Bulan tujuan tidak boleh sama dengan bulan sumber.');
    return;
  }
  if (periodsDB[targetKey] && !confirm(`Data untuk ${formatPeriodLabel(targetKey)} sudah ada. Timpa dengan salinan baru?`)) {
    return;
  }

  const sourceList = periodsDB[srcKey] || [];
  const srcLabelUpper = formatPeriodLabel(srcKey).toUpperCase();

  const cloned = sourceList
    .filter(a => !(excludeOff && `${a.date} ${a.note}`.toLowerCase().includes('off')))
    .map((a, index) => {
      let newNote = '';
      if (carryUnpaid && a.status !== 'LUNAS') {
        newNote = `${srcLabelUpper} BELUM LUNAS`;
      } else if (`${a.date} ${a.note}`.toLowerCase().includes('off')) {
        newNote = 'OFF';
      }
      return {
        id: `${targetKey}-${index}-${Date.now()}`,
        name: a.name,
        className: a.className,
        status: 'BELUM LUNAS',
        date: newNote === 'OFF' ? 'OFF' : '',
        amount: 0,
        note: newNote
      };
    });

  periodsDB[targetKey] = cloned;
  saveDatabase();

  activeYear = targetY;
  activeMonth = targetM;
  document.getElementById('selectYear').value = activeYear;
  document.getElementById('selectMonth').value = activeMonth;

  closeRolloverModal();
  switchView('MONTHLY');
  showToast(`Periode ${formatPeriodLabel(targetKey)} berhasil dibuat (${cloned.length} atlet)`);
});

// Empty Period Banner Buttons
document.getElementById('btnBannerRollover').addEventListener('click', () => {
  openRolloverModal();
  document.getElementById('rolloverTargetMonth').value = activeMonth;
  document.getElementById('rolloverTargetYear').value = activeYear;
});

document.getElementById('btnBannerCreateEmpty').addEventListener('click', () => {
  const key = getPeriodKey();
  periodsDB[key] = [];
  saveDatabase();
  renderAll();
  showToast(`Lembar kosong ${formatPeriodLabel(key)} dibuat`);
});

// Period Selectors & Navigation
document.getElementById('selectMonth').addEventListener('change', (e) => {
  activeMonth = e.target.value;
  renderAll();
});

document.getElementById('selectYear').addEventListener('change', (e) => {
  activeYear = e.target.value;
  renderAll();
});

document.getElementById('viewTabMonthly').addEventListener('click', () => switchView('MONTHLY'));
document.getElementById('viewTabYearly').addEventListener('click', () => switchView('YEARLY'));

// Search, Filter & Modal Controls
document.querySelectorAll('.class-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedClass = btn.getAttribute('data-class');
    syncClassTabsUI();
    renderAll();
  });
});

document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderAthletesList();
});

document.getElementById('statusFilter').addEventListener('change', (e) => {
  statusFilter = e.target.value;
  renderAthletesList();
});

document.getElementById('btnClearFilters').addEventListener('click', () => {
  selectedClass = 'ALL';
  searchQuery = '';
  statusFilter = 'ALL';
  document.getElementById('searchInput').value = '';
  document.getElementById('statusFilter').value = 'ALL';
  syncClassTabsUI();
  renderAll();
});

document.getElementById('btnOpenAddModal').addEventListener('click', () => openAthleteModal(null));
document.getElementById('btnCloseModal').addEventListener('click', closeAthleteModal);
document.getElementById('btnCancelModal').addEventListener('click', closeAthleteModal);
document.getElementById('btnCloseWaModal').addEventListener('click', () => {
  waModal.classList.add('hidden');
  waModal.classList.remove('flex');
});

document.getElementById('btnOpenRollover').addEventListener('click', openRolloverModal);
document.getElementById('btnCloseRollover').addEventListener('click', closeRolloverModal);
document.getElementById('btnCancelRollover').addEventListener('click', closeRolloverModal);

// Backup & Restore Modal (Lokal JSON Darurat)
const backupModal = document.getElementById('backupModal');
document.getElementById('btnOpenBackup').addEventListener('click', () => {
  backupModal.classList.remove('hidden');
  backupModal.classList.add('flex');
});
document.getElementById('btnCloseBackup').addEventListener('click', () => {
  backupModal.classList.add('hidden');
  backupModal.classList.remove('flex');
});

document.getElementById('btnDownloadJson').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(periodsDB, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Backup_Database_SPP_Marabunta_${getTodayFormatted().replace(/\//g, '-')}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showToast('File cadangan JSON berhasil diunduh');
});

document.getElementById('inputRestoreJson').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Format file cadangan tidak valid');
      }
      periodsDB = { ...periodsDB, ...parsed };
      saveDatabase();
      backupModal.classList.add('hidden');
      backupModal.classList.remove('flex');
      renderAll();
      showToast('Database berhasil dipulihkan & dikirim ke Firebase!');
    } catch (err) {
      alert('Gagal membaca file cadangan JSON: ' + err.message);
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

// =======================================================
// MODAL KONFIRMASI RESET DATABASE (ANTI SALAH KLIK)
// =======================================================
const resetConfirmModal = document.getElementById('resetConfirmModal');
const inputResetConfirmText = document.getElementById('inputResetConfirmText');
const btnConfirmResetFinal = document.getElementById('btnConfirmResetFinal');

function openResetConfirmModal() {
  inputResetConfirmText.value = '';
  btnConfirmResetFinal.disabled = true;
  resetConfirmModal.classList.remove('hidden');
  resetConfirmModal.classList.add('flex');
  setTimeout(() => inputResetConfirmText.focus(), 100);
}

function closeResetConfirmModal() {
  resetConfirmModal.classList.add('hidden');
  resetConfirmModal.classList.remove('flex');
}

// Klik tombol Reset di menu Backup → buka modal konfirmasi
document.getElementById('btnResetAllData')?.addEventListener('click', () => {
  openResetConfirmModal();
});

// Tutup modal saat klik Batal
document.getElementById('btnCancelResetModal')?.addEventListener('click', closeResetConfirmModal);

// Aktifkan tombol "Ya, Reset Sekarang" hanya jika ketikan tepat "RESET"
inputResetConfirmText?.addEventListener('input', (e) => {
  const isValid = e.target.value.trim().toUpperCase() === 'RESET';
  btnConfirmResetFinal.disabled = !isValid;
});

// Eksekusi reset ke data awal PDF
btnConfirmResetFinal?.addEventListener('click', () => {
  periodsDB = { '2026-12': JSON.parse(JSON.stringify(INITIAL_DEC_2026)) };
  activeYear = '2026';
  activeMonth = '12';
  document.getElementById('selectYear').value = activeYear;
  document.getElementById('selectMonth').value = activeMonth;
  saveDatabase();

  closeResetConfirmModal();
  backupModal.classList.add('hidden');
  backupModal.classList.remove('flex');
  switchView('MONTHLY');
  showToast('Database online berhasil dikembalikan ke data awal PDF');
});

// Register Service Worker (PWA)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Initialize App
// loadDatabase();

// =======================================================
// FITUR PENGELUARAN CLUB (GAJI PELATIH & OPERASIONAL)
// =======================================================
const EXP_STORAGE_KEY = 'marabunta_expenses_v1';
const EXP_DOC_REF = db.collection('marabunta_spp').doc('pengeluaran_club');

let expensesDB = {}; // Format: { "2026-12": [ { id, category, title, amount, date, note } ] }
let selectedExpenseCat = 'ALL';

function saveExpensesDB() {
  localStorage.setItem(EXP_STORAGE_KEY, JSON.stringify(expensesDB));
  EXP_DOC_REF.set({
    expenses: expensesDB,
    updatedAt: new Date().toISOString()
  }).catch((err) => console.error('Gagal simpan pengeluaran ke Firestore:', err));
}

function loadExpensesDB() {
  try {
    const raw = localStorage.getItem(EXP_STORAGE_KEY);
    if (raw) expensesDB = JSON.parse(raw);
  } catch (e) {}

  EXP_DOC_REF.onSnapshot((doc) => {
    if (doc.exists && doc.data().expenses) {
      expensesDB = doc.data().expenses;
      localStorage.setItem(EXP_STORAGE_KEY, JSON.stringify(expensesDB));
      if (activeView === 'EXPENSES') renderExpenses();
    }
  });
}

function getCurrentExpenses() {
  const key = getPeriodKey();
  if (!expensesDB[key]) expensesDB[key] = [];
  return expensesDB[key];
}

function renderExpenses() {
  const key = getPeriodKey();
  const periodLabel = formatPeriodLabel(key);
  document.getElementById('expPeriodLabel').textContent = periodLabel;

  // Hitung pemasukan SPP bulan aktif
  const athletes = periodsDB[key] || [];
  const totalIncome = athletes
    .filter(a => a.status === 'LUNAS')
    .reduce((sum, a) => sum + (Number(a.amount) || 0), 0);

  // Hitung pengeluaran bulan aktif
  const expList = getCurrentExpenses();
  const totalCoach = expList
    .filter(e => e.category === 'GAJI_PELATIH')
    .reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const totalOps = expList
    .filter(e => e.category === 'OPERASIONAL')
    .reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const balance = totalIncome - (totalCoach + totalOps);

  document.getElementById('expKpiIncome').textContent = formatRupiah(totalIncome);
  document.getElementById('expKpiCoach').textContent = formatRupiah(totalCoach);
  document.getElementById('expKpiOps').textContent = formatRupiah(totalOps);
  const balEl = document.getElementById('expKpiBalance');
  balEl.textContent = formatRupiah(balance);
  balEl.className = `text-lg sm:text-2xl font-extrabold mt-1.5 truncate ${balance < 0 ? 'text-rose-600' : 'text-slate-900'}`;

  // Filter kategori
  const filtered = selectedExpenseCat === 'ALL'
    ? expList
    : expList.filter(e => e.category === selectedExpenseCat);

  const tbody = document.getElementById('expenseTableBody');
  const mobileBox = document.getElementById('expenseMobileCards');
  const emptyBox = document.getElementById('expenseEmptyState');

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    mobileBox.innerHTML = '';
    emptyBox.classList.remove('hidden');
    return;
  }
  emptyBox.classList.add('hidden');

  const catLabel = (c) => c === 'GAJI_PELATIH' ? 'Gaji Pelatih' : 'Operasional';
  const catBadge = (c) => c === 'GAJI_PELATIH'
    ? 'bg-sky-100 text-sky-800'
    : 'bg-amber-100 text-amber-800';

  // Mobile cards
  mobileBox.innerHTML = filtered.map((e, i) => `
    <div class="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs space-y-2">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${catBadge(e.category)}">${catLabel(e.category)}</span>
          <h4 class="font-extrabold text-sm text-slate-900 mt-1">${escapeHtml(e.title)}</h4>
          <p class="text-[11px] text-slate-500">${escapeHtml(e.date || '-')}${e.note ? ' • ' + escapeHtml(e.note) : ''}</p>
        </div>
        <span class="font-extrabold text-sm text-rose-600 shrink-0">${formatRupiah(e.amount)}</span>
      </div>
      <div class="flex justify-end">
        <button data-exp-edit="${e.id}" class="btn-touch px-3 py-1.5 bg-sky-100 text-sky-900 rounded-xl text-xs font-bold cursor-pointer">Edit</button>
      </div>
    </div>
  `).join('');

  // Desktop table
  tbody.innerHTML = filtered.map((e, i) => `
    <tr class="hover:bg-slate-50 transition">
      <td class="py-3 px-4 text-center text-slate-400 font-medium">${i + 1}</td>
      <td class="py-3 px-4 text-slate-600 whitespace-nowrap">${escapeHtml(e.date || '-')}</td>
      <td class="py-3 px-4 whitespace-nowrap">
        <span class="px-2.5 py-1 rounded-full text-xs font-bold ${catBadge(e.category)}">${catLabel(e.category)}</span>
      </td>
      <td class="py-3 px-4 font-bold text-slate-900">
        ${escapeHtml(e.title)}
        ${e.note ? `<span class="block text-xs font-normal text-slate-500">${escapeHtml(e.note)}</span>` : ''}
      </td>
      <td class="py-3 px-4 font-bold text-rose-600 whitespace-nowrap">${formatRupiah(e.amount)}</td>
      <td class="py-3 px-4 text-right">
        <button data-exp-edit="${e.id}" class="px-2.5 py-1.5 bg-sky-100 hover:bg-sky-200 text-sky-800 rounded-lg text-xs font-bold cursor-pointer">Edit</button>
      </td>
    </tr>
  `).join('');
}

// Perluas fungsi switchView untuk mendukung tab EXPENSES
const _origSwitchView = switchView;
switchView = function(view) {
  const expContainer = document.getElementById('expensesViewContainer');
  const btnExp = document.getElementById('viewTabExpenses');
  const btnM = document.getElementById('viewTabMonthly');
  const btnY = document.getElementById('viewTabYearly');

  if (view === 'EXPENSES') {
    activeView = 'EXPENSES';
    [btnM, btnY].forEach(b => {
      b.className = 'view-tab flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-sky-100 hover:bg-white/10 transition cursor-pointer';
    });
    btnExp.className = 'view-tab active flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-white text-sky-900 shadow-sm transition cursor-pointer';
    document.getElementById('monthlyViewContainer').classList.add('hidden');
    document.getElementById('emptyPeriodBanner').classList.add('hidden');
    document.getElementById('yearlyViewContainer').classList.add('hidden');
    expContainer.classList.remove('hidden');
    renderExpenses();
  } else {
    expContainer.classList.add('hidden');
    btnExp.className = 'view-tab flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold text-sky-100 hover:bg-white/10 transition cursor-pointer';
    _origSwitchView(view);
  }
};

// Perluas renderAll agar ikut memperbarui tampilan pengeluaran saat bulan/tahun diganti
const _origRenderAll = renderAll;
renderAll = function() {
  if (activeView === 'EXPENSES') {
    renderSummary();
    renderExpenses();
  } else {
    _origRenderAll();
  }
};

document.getElementById('viewTabExpenses')?.addEventListener('click', () => switchView('EXPENSES'));

// Filter kategori pengeluaran
document.querySelectorAll('.exp-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    selectedExpenseCat = btn.getAttribute('data-exp-cat');
    document.querySelectorAll('.exp-tab').forEach(b => {
      const active = b.getAttribute('data-exp-cat') === selectedExpenseCat;
      b.className = active
        ? 'exp-tab px-3.5 py-2 rounded-xl text-xs font-bold bg-sky-800 text-white shadow-sm transition whitespace-nowrap cursor-pointer'
        : 'exp-tab px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition whitespace-nowrap cursor-pointer';
    });
    renderExpenses();
  });
});

// Modal Tambah / Edit Pengeluaran
const expenseModal = document.getElementById('expenseModal');
function openExpenseModal(item = null) {
  document.getElementById('expenseModalTitle').textContent = item ? 'Edit Pengeluaran' : `Tambah Pengeluaran (${formatPeriodLabel(getPeriodKey())})`;
  document.getElementById('editExpenseId').value = item ? item.id : '';
  document.getElementById('expInputCategory').value = item ? item.category : (selectedExpenseCat !== 'ALL' ? selectedExpenseCat : 'GAJI_PELATIH');
  document.getElementById('expInputTitle').value = item ? item.title : '';
  document.getElementById('expInputAmount').value = item ? item.amount : '';
  document.getElementById('expInputDate').value = item ? item.date : getTodayFormatted();
  document.getElementById('expInputNote').value = item ? item.note : '';
  document.getElementById('btnDeleteExpense').classList.toggle('hidden', !item);
  expenseModal.classList.remove('hidden');
  expenseModal.classList.add('flex');
}
function closeExpenseModal() {
  expenseModal.classList.add('hidden');
  expenseModal.classList.remove('flex');
}

document.getElementById('btnOpenExpenseModal')?.addEventListener('click', () => openExpenseModal(null));
document.getElementById('btnCloseExpenseModal')?.addEventListener('click', closeExpenseModal);
document.getElementById('btnCancelExpenseModal')?.addEventListener('click', closeExpenseModal);

document.getElementById('expenseForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const list = getCurrentExpenses();
  const id = document.getElementById('editExpenseId').value;
  const payload = {
    category: document.getElementById('expInputCategory').value,
    title: document.getElementById('expInputTitle').value.trim(),
    amount: Number(document.getElementById('expInputAmount').value) || 0,
    date: document.getElementById('expInputDate').value.trim(),
    note: document.getElementById('expInputNote').value.trim()
  };

  if (id) {
    const idx = list.findIndex(x => x.id === id);
    if (idx !== -1) list[idx] = { ...list[idx], ...payload };
    showToast('Pengeluaran diperbarui');
  } else {
    list.unshift({ id: 'exp-' + Date.now(), ...payload });
    showToast('Pengeluaran ditambahkan');
  }
  saveExpensesDB();
  closeExpenseModal();
  renderExpenses();
});

document.getElementById('btnDeleteExpense')?.addEventListener('click', () => {
  const id = document.getElementById('editExpenseId').value;
  if (!id) return;
  openDeleteConfirmModal({
    title: 'Hapus Pengeluaran?',
    desc: 'Catatan pengeluaran ini akan dihapus dari bulan aktif.',
    onConfirm: () => {
      expensesDB[getPeriodKey()] = getCurrentExpenses().filter(x => x.id !== id);
      saveExpensesDB();
      closeExpenseModal();
      renderExpenses();
      showToast('Pengeluaran dihapus');
    }
  });
});

function handleExpenseEditClick(e) {
  const btn = e.target.closest('button[data-exp-edit]');
  if (!btn) return;
  const item = getCurrentExpenses().find(x => x.id === btn.getAttribute('data-exp-edit'));
  if (item) openExpenseModal(item);
}
document.getElementById('expenseTableBody')?.addEventListener('click', handleExpenseEditClick);
document.getElementById('expenseMobileCards')?.addEventListener('click', handleExpenseEditClick);

// Mulai sinkronisasi pengeluaran
// loadExpensesDB();

// =======================================================
// FITUR INTERAKTIVITAS & RESPONSIVITAS TAMBAHAN
// =======================================================

// 1. Indikator Koneksi Online / Offline Real-Time
const connBadge = document.getElementById('connStatusBadge');
function updateConnectionStatus() {
  if (!connBadge) return;
  if (navigator.onLine) {
    connBadge.textContent = 'Online';
    connBadge.className = 'ml-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-100 border border-emerald-300/30';
  } else {
    connBadge.textContent = 'Offline (Lokal)';
    connBadge.className = 'ml-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/30 text-amber-100 border border-amber-300/40';
  }
}
window.addEventListener('online', () => {
  updateConnectionStatus();
  showToast('Kembali online — data tersinkronisasi ke Firebase');
});
window.addEventListener('offline', () => {
  updateConnectionStatus();
  showToast('Mode Offline: Perubahan disimpan sementara di HP');
});
updateConnectionStatus();

// 2. Floating Button "Kembali ke Atas"
const btnBackToTop = document.getElementById('btnBackToTop');
if (btnBackToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      btnBackToTop.classList.remove('opacity-0', 'pointer-events-none');
      btnBackToTop.classList.add('opacity-100');
    } else {
      btnBackToTop.classList.add('opacity-0', 'pointer-events-none');
      btnBackToTop.classList.remove('opacity-100');
    }
  });
  btnBackToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 3. Shortcut Keyboard di Laptop (Tekan '/' atau 'Ctrl+K' untuk langsung mencari)
window.addEventListener('keydown', (e) => {
  const tag = (e.target.tagName || '').toLowerCase();
  const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
  if ((e.key === '/' && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
    e.preventDefault();
    const searchEl = document.getElementById('searchInput');
    if (searchEl && activeView === 'MONTHLY') {
      searchEl.focus();
      searchEl.select();
    }
  }
  // Tekan 'Escape' untuk menutup modal yang terbuka
  if (e.key === 'Escape') {
    ['athleteModal', 'rolloverModal', 'waModal', 'backupModal', 'expenseModal', 'waQueueModal', 'resetConfirmModal', 'logoutConfirmModal', 'deleteConfirmModal'].forEach(id => {
      const m = document.getElementById(id);
      if (m && !m.classList.contains('hidden')) {
        m.classList.add('hidden');
        m.classList.remove('flex');
      }
    });
  }
});

// 4. Getaran halus (Haptic Feedback) saat menandai Lunas di HP
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action="quick-pay"]');
  if (btn && navigator.vibrate) {
    navigator.vibrate(25);
  }
});

// =======================================================
// ANIMASI COUNT-UP NOMINAL ANGKA KPI (EASE-OUT)
// =======================================================
function animateValue(el, endValue, { isCurrency = false, isPercent = false, duration = 650 } = {}) {
  if (!el) return;
  const target = Number(endValue) || 0;
  const start = Number(el.dataset.lastVal) || 0;

  // Jika nilainya sama persis, tidak perlu animasi ulang
  if (start === target && el.textContent.trim() !== '') return;

  // Batal animasi sebelumnya jika user cepat berpindah tab/filter
  if (el._animFrame) cancelAnimationFrame(el._animFrame);

  const startTime = performance.now();
  el.dataset.lastVal = target;

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    // Kurva ease-out cubic agar cepat di awal & halus di akhir
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * eased);

    if (isCurrency) {
      el.textContent = formatRupiah(current);
    } else if (isPercent) {
      el.textContent = `${current}%`;
    } else {
      el.textContent = current.toLocaleString('id-ID');
    }

    if (progress < 1) {
      el._animFrame = requestAnimationFrame(step);
    }
  }

  el._animFrame = requestAnimationFrame(step);
}

// Helper untuk mengubah teks "Rp1.250.000" atau "75%" menjadi angka murni
function parseNumericText(text) {
  const num = Number(String(text || '').replace(/[^0-9-]/g, ''));
  return isNaN(num) ? 0 : num;
}

// Sambungkan ke renderSummary()
const _origRenderSummaryForAnim = renderSummary;
renderSummary = function() {
  _origRenderSummaryForAnim();
  const list = getCurrentAthletes();
  if (!list) return;

  const scoped = selectedClass === 'ALL' ? list : list.filter(a => a.className === selectedClass);
  const total = scoped.length;
  const paidList = scoped.filter(a => a.status === 'LUNAS');
  const unpaidCount = total - paidList.length;
  const totalAmount = paidList.reduce((acc, cur) => acc + (Number(cur.amount) || 0), 0);
  const paidPct = total > 0 ? Math.round((paidList.length / total) * 100) : 0;

  animateValue(document.getElementById('kpiTotalAthletes'), total, { duration: 500 });
  animateValue(document.getElementById('kpiTotalCollected'), totalAmount, { isCurrency: true, duration: 750 });
  animateValue(document.getElementById('kpiPaidCount'), paidList.length, { duration: 550 });
  animateValue(document.getElementById('kpiPaidPercent'), paidPct, { isPercent: true, duration: 550 });
  animateValue(document.getElementById('kpiUnpaidCount'), unpaidCount, { duration: 550 });
  animateValue(document.getElementById('kpiUnpaidPercent'), 100 - paidPct, { isPercent: true, duration: 550 });
};

// Sambungkan ke renderYearlyRecap()
if (typeof renderYearlyRecap === 'function') {
  const _origYearlyForAnim = renderYearlyRecap;
  renderYearlyRecap = function() {
    _origYearlyForAnim();
    const el = document.getElementById('yearlyGrandTotal');
    if (el) animateValue(el, parseNumericText(el.textContent), { isCurrency: true, duration: 800 });
  };
}

// Sambungkan ke renderExpenses() (jika fitur Pengeluaran sudah terpasang)
if (typeof renderExpenses === 'function') {
  const _origExpForAnim = renderExpenses;
  renderExpenses = function() {
    _origExpForAnim();
    animateValue(document.getElementById('expKpiIncome'), parseNumericText(document.getElementById('expKpiIncome')?.textContent), { isCurrency: true, duration: 700 });
    animateValue(document.getElementById('expKpiCoach'), parseNumericText(document.getElementById('expKpiCoach')?.textContent), { isCurrency: true, duration: 700 });
    animateValue(document.getElementById('expKpiOps'), parseNumericText(document.getElementById('expKpiOps')?.textContent), { isCurrency: true, duration: 700 });
    animateValue(document.getElementById('expKpiBalance'), parseNumericText(document.getElementById('expKpiBalance')?.textContent), { isCurrency: true, duration: 800 });
  };
}

// =======================================================
// 1. FILTER & SIMPAN METODE BAYAR (CASH / TRANSFER)
// =======================================================
let methodFilter = 'ALL';

// Helper untuk membaca metode bayar dari field `method` atau teks `note` lama (misal "Cash")
function detectPaymentMethod(a) {
  if (a.method) return a.method.toUpperCase();
  const n = (a.note || '').toLowerCase();
  if (n.includes('cash') || n.includes('tunai')) return 'CASH';
  if (n.includes('tf') || n.includes('transfer')) return 'TRANSFER';
  return '';
}

// Perluas getFilteredAthletes agar ikut menyaring berdasarkan Metode Bayar
const _origGetFiltered = getFilteredAthletes;
getFilteredAthletes = function() {
  const base = _origGetFiltered();
  if (methodFilter === 'ALL') return base;
  return base.filter(a => detectPaymentMethod(a) === methodFilter);
};

document.getElementById('methodFilter')?.addEventListener('change', (e) => {
  methodFilter = e.target.value;
  renderAthletesList();
});

// Reset filter metode saat tombol "Tampilkan Semua Atlet" diklik
document.getElementById('btnClearFilters')?.addEventListener('click', () => {
  methodFilter = 'ALL';
  const mf = document.getElementById('methodFilter');
  if (mf) mf.value = 'ALL';
});

// Isi & simpan pilihan metode bayar di Modal Edit/Tambah Atlet
const _origOpenAthleteModal = openAthleteModal;
openAthleteModal = function(athlete = null) {
  _origOpenAthleteModal(athlete);
  const methodEl = document.getElementById('inputMethod');
  if (methodEl) methodEl.value = athlete ? detectPaymentMethod(athlete) : '';
};




// =======================================================
// 2. GRAFIK KEUANGAN INTERAKTIF (CHART.JS)
// =======================================================
let yearlyChartInstance = null;

function renderYearlyChart() {
  const canvas = document.getElementById('yearlyFinanceChart');
  if (!canvas || typeof Chart === 'undefined') return;

  const yearLabel = document.getElementById('chartYearLabel');
  if (yearLabel) yearLabel.textContent = activeYear;

  const months = Object.keys(MONTH_NAMES).sort();
  const labels = months.map(m => MONTH_NAMES[m].slice(0, 3));

  const incomeData = months.map(m => {
    const list = periodsDB[`${activeYear}-${m}`] || [];
    return list
      .filter(a => a.status === 'LUNAS')
      .reduce((sum, a) => sum + (Number(a.amount) || 0), 0);
  });

  const expenseData = months.map(m => {
    const expList = (typeof expensesDB !== 'undefined' && expensesDB[`${activeYear}-${m}`])
      ? expensesDB[`${activeYear}-${m}`]
      : [];
    return expList.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  });

  if (yearlyChartInstance) {
    yearlyChartInstance.destroy();
  }

  yearlyChartInstance = new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Pemasukan SPP',
          data: incomeData,
          backgroundColor: 'rgba(16, 185, 129, 0.85)',
          borderRadius: 6
        },
        {
          label: 'Pengeluaran (Gaji & Ops)',
          data: expenseData,
          backgroundColor: 'rgba(244, 63, 94, 0.8)',
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${formatRupiah(ctx.raw)}`
          }
        },
        legend: {
          position: 'top',
          labels: { boxWidth: 12, font: { weight: 'bold', size: 11 } }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (val) => val >= 1000000 ? `Rp${(val / 1000000).toFixed(1)}jt` : formatRupiah(val),
            font: { size: 10 }
          }
        },
        x: {
          ticks: { font: { size: 11, weight: 'bold' } }
        }
      }
    }
  });
}

// Sambungkan grafik agar ikut ter-update saat buka tab Rekap Tahunan
const _origYearlyForChart = renderYearlyRecap;
renderYearlyRecap = function() {
  _origYearlyForChart();
  renderYearlyChart();
};


// =======================================================
// 3. ANTREAN PENGINGAT WA MASSAL (BELUM LUNAS)
// =======================================================
let waQueueList = [];
let waQueueIndex = 0;

const waQueueModal = document.getElementById('waQueueModal');

function renderWaQueueItem() {
  if (waQueueList.length === 0) return;

  if (waQueueIndex >= waQueueList.length) {
    waQueueModal.classList.add('hidden');
    waQueueModal.classList.remove('flex');
    showToast('Semua antrean pengingat WA selesai!');
    return;
  }

  const athlete = waQueueList[waQueueIndex];
  const fee = formatRupiah(CLASS_FEES[athlete.className] || 250000);
  const periodLabel = formatPeriodLabel(getPeriodKey());
  const extraNote = athlete.note ? `\nCatatan administrasi: *${athlete.note}*` : '';
  const msg = `Halo Bapak/Ibu Orang Tua/Wali dari *${athlete.name}*,\n\nKami dari Pengurus *Marabunta Swimming Club* menginformasikan bahwa iuran SPP untuk kelompok *${athlete.className}* periode *${periodLabel}* sebesar *${fee}* tercatat *BELUM LUNAS*.${extraNote}\n\nMohon konfirmasi apabila sudah melakukan pembayaran. Terima kasih.`;

  document.getElementById('waQueueProgress').textContent = `Atlet ${waQueueIndex + 1} dari ${waQueueList.length} belum lunas`;
  document.getElementById('waQueueName').textContent = athlete.name;
  document.getElementById('waQueueMeta').textContent = `${athlete.className} • ${periodLabel}`;
  document.getElementById('waQueueFee').textContent = fee;
  document.getElementById('waQueueMessage').value = msg;
  document.getElementById('btnWaQueueSend').href = `https://wa.me/?text=${encodeURIComponent(msg)}`;
}

document.getElementById('btnOpenWaQueue')?.addEventListener('click', () => {
  const list = getFilteredAthletes().filter(a => a.status !== 'LUNAS');
  if (list.length === 0) {
    showToast('Tidak ada atlet belum lunas pada filter saat ini!');
    return;
  }
  waQueueList = list;
  waQueueIndex = 0;
  renderWaQueueItem();
  waQueueModal.classList.remove('hidden');
  waQueueModal.classList.add('flex');
});

document.getElementById('waQueueMessage')?.addEventListener('input', (e) => {
  document.getElementById('btnWaQueueSend').href = `https://wa.me/?text=${encodeURIComponent(e.target.value)}`;
});

document.getElementById('btnWaQueueSkip')?.addEventListener('click', () => {
  waQueueIndex += 1;
  renderWaQueueItem();
});

document.getElementById('btnWaQueueSend')?.addEventListener('click', () => {
  // Geser ke atlet berikutnya sesaat setelah WhatsApp terbuka
  setTimeout(() => {
    waQueueIndex += 1;
    renderWaQueueItem();
  }, 400);
});

document.getElementById('btnCloseWaQueue')?.addEventListener('click', () => {
  waQueueModal.classList.add('hidden');
  waQueueModal.classList.remove('flex');
});

// =======================================================
// AUTENTIKASI FIREBASE + AUTO LOGOUT (SESSION TIMEOUT)
// =======================================================
const AUTO_LOGOUT_MINUTES = 15; // <-- Ubah angka menit sesuai kebutuhan (misal: 5, 10, 15, 30)
const AUTO_LOGOUT_MS = AUTO_LOGOUT_MINUTES * 60 * 1000;
const LAST_ACTIVITY_KEY = 'marabunta_last_activity';
let sessionCheckTimer = null;

function updateLastActivity() {
  if (auth.currentUser) {
    localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));
  }
}

function forceAutoLogout() {
  clearInterval(sessionCheckTimer);
  sessionCheckTimer = null;
  localStorage.removeItem(LAST_ACTIVITY_KEY);
  auth.signOut().then(() => {
    showToast(`Sesi berakhir (${AUTO_LOGOUT_MINUTES} menit). Silakan login ulang.`);
  });
}

function checkSessionTimeout() {
  if (!auth.currentUser) return;
  const last = Number(localStorage.getItem(LAST_ACTIVITY_KEY) || 0);
  if (last && Date.now() - last >= AUTO_LOGOUT_MS) {
    forceAutoLogout();
  }
}

function startSessionWatcher() {
  updateLastActivity();
  if (sessionCheckTimer) clearInterval(sessionCheckTimer);
  // Cek setiap 10 detik apakah waktu sesi sudah habis
  sessionCheckTimer = setInterval(checkSessionTimeout, 10000);
}

// Perbarui waktu aktivitas setiap kali pengguna berinteraksi
['click', 'keydown', 'scroll', 'touchstart', 'mousemove'].forEach((evt) => {
  window.addEventListener(evt, updateLastActivity, { passive: true });
});

// Cek juga saat tab browser/HP dibuka kembali dari background
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    checkSessionTimeout();
  }
});

const loginScreen = document.getElementById('loginScreen');
const loginCard = document.getElementById('loginCard');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const btnLoginSubmit = document.getElementById('btnLoginSubmit');
const loginBtnText = document.getElementById('loginBtnText');

document.getElementById('togglePasswordBtn')?.addEventListener('click', () => {
  const pwd = document.getElementById('loginPassword');
  pwd.type = pwd.type === 'password' ? 'text' : 'password';
});

auth.onAuthStateChanged((user) => {
  if (user) {
    // Jika sesi sebelumnya sudah kadaluarsa, langsung logout
    const last = Number(localStorage.getItem(LAST_ACTIVITY_KEY) || 0);
    if (last && Date.now() - last >= AUTO_LOGOUT_MS) {
      forceAutoLogout();
      return;
    }
    loginScreen.classList.add('hidden');
    startSessionWatcher();
    loadDatabase();
    loadExpensesDB();
  } else {
    if (sessionCheckTimer) {
      clearInterval(sessionCheckTimer);
      sessionCheckTimer = null;
    }
    localStorage.removeItem(LAST_ACTIVITY_KEY);
    loginScreen.classList.remove('hidden');
  }
});

const welcomeModal = document.getElementById('welcomeModal');
const welcomeCard = document.getElementById('welcomeCard');
let welcomeTimer = null;

function showWelcomeModal() {
  if (!welcomeModal || !welcomeCard) return;
  welcomeModal.classList.remove('hidden');
  welcomeModal.classList.add('flex');

  // Restart animasi pop-in
  welcomeCard.classList.remove('welcome-animate');
  void welcomeCard.offsetWidth;
  welcomeCard.classList.add('welcome-animate');

  // Tutup otomatis setelah 2 detik
  clearTimeout(welcomeTimer);
  welcomeTimer = setTimeout(closeWelcomeModal, 3000);
}

function closeWelcomeModal() {
  if (!welcomeModal) return;
  clearTimeout(welcomeTimer);
  welcomeModal.classList.add('hidden');
  welcomeModal.classList.remove('flex');
}

document.getElementById('btnCloseWelcome')?.addEventListener('click', closeWelcomeModal);
welcomeModal?.addEventListener('click', (e) => {
  if (e.target === welcomeModal) closeWelcomeModal();
});

loginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  loginError.classList.add('hidden');
  btnLoginSubmit.disabled = true;
  loginBtnText.textContent = 'Memeriksa akun...';

  try {
    await auth.signInWithEmailAndPassword(email, password);
    localStorage.setItem(LAST_ACTIVITY_KEY, String(Date.now()));
   showWelcomeModal();
  } catch (err) {
    loginError.textContent = 'Email atau password salah. Pastikan akun sudah terdaftar.';
    loginError.classList.remove('hidden');
    loginCard.classList.remove('shake');
    void loginCard.offsetWidth;
    loginCard.classList.add('shake');
  } finally {
    btnLoginSubmit.disabled = false;
    loginBtnText.textContent = 'Masuk ke Dashboard';
  }
});

// =======================================================
// MODAL KONFIRMASI KELUAR (LOGOUT)
// =======================================================
const logoutConfirmModal = document.getElementById('logoutConfirmModal');
const logoutConfirmCard = document.getElementById('logoutConfirmCard');

function openLogoutModal() {
  if (!logoutConfirmModal || !logoutConfirmCard) return;
  logoutConfirmModal.classList.remove('hidden');
  logoutConfirmModal.classList.add('flex');

  // Pakai ulang animasi pop-in dari welcome modal
  logoutConfirmCard.classList.remove('welcome-animate');
  void logoutConfirmCard.offsetWidth;
  logoutConfirmCard.classList.add('welcome-animate');
}

function closeLogoutModal() {
  if (!logoutConfirmModal) return;
  logoutConfirmModal.classList.add('hidden');
  logoutConfirmModal.classList.remove('flex');
}

document.getElementById('btnLogout')?.addEventListener('click', openLogoutModal);
document.getElementById('btnCancelLogout')?.addEventListener('click', closeLogoutModal);
logoutConfirmModal?.addEventListener('click', (e) => {
  if (e.target === logoutConfirmModal) closeLogoutModal();
});

document.getElementById('btnConfirmLogout')?.addEventListener('click', () => {
  closeLogoutModal();
  if (typeof LAST_ACTIVITY_KEY !== 'undefined') {
    localStorage.removeItem(LAST_ACTIVITY_KEY);
  }
  auth.signOut().then(() => showToast('Anda telah keluar'));
});

// =======================================================
// TAMPILKAN LABA BERSIH DI TAB LAPORAN BULANAN
// =======================================================
function updateMonthlyNetProfit() {
  const key = getPeriodKey();
  const list = periodsDB[key] || [];
  const totalIncome = list
    .filter(a => a.status === 'LUNAS')
    .reduce((acc, cur) => acc + (Number(cur.amount) || 0), 0);

  const expList = (typeof expensesDB !== 'undefined' && expensesDB[key]) ? expensesDB[key] : [];
  const totalExpense = expList.reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
  const netProfit = totalIncome - totalExpense;

  const profitEl = document.getElementById('kpiNetProfit');
  const expLabelEl = document.getElementById('kpiTotalExpenseLabel');

  if (profitEl) {
    if (typeof animateValue === 'function') {
      animateValue(profitEl, netProfit, { isCurrency: true, duration: 750 });
    } else {
      profitEl.textContent = formatRupiah(netProfit);
    }
    // Jika minus (rugi), teks otomatis berubah warna merah muda
    profitEl.classList.toggle('text-rose-300', netProfit < 0);
  }
  if (expLabelEl) {
    expLabelEl.textContent = `Keluar: ${formatRupiah(totalExpense)}`;
  }
}

// Otomatis panggil setiap kali renderSummary() berjalan (termasuk saat ganti bulan/status)
const _origRenderSummaryForProfit = renderSummary;
renderSummary = function() {
  _origRenderSummaryForProfit();
  updateMonthlyNetProfit();
};

// Otomatis perbarui Laba Bersih di Laporan Bulanan setiap kali pengeluaran berubah
if (typeof saveExpensesDB === 'function') {
  const _origSaveExpForProfit = saveExpensesDB;
  saveExpensesDB = function() {
    _origSaveExpForProfit();
    updateMonthlyNetProfit();
  };
}

// =======================================================
// EKSPOR LAPORAN CSV OTOMATIS RAPI DI EXCEL (DENGAN TABEL)
// =======================================================
function exportMonthlyCSV() {
  const key = getPeriodKey();
  const periodLabel = formatPeriodLabel(key);
  const athletes = getCurrentAthletes() || [];
  const expenses = (typeof expensesDB !== 'undefined' && expensesDB[key]) ? expensesDB[key] : [];

  // Hitung ringkasan keuangan
  const paidAthletes = athletes.filter(a => a.status === 'LUNAS');
  const totalIncome = paidAthletes.reduce((sum, a) => sum + (Number(a.amount) || 0), 0);
  const totalCoachExp = expenses
    .filter(e => (e.category || '').toUpperCase() === 'GAJI')
    .reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const totalOpsExp = expenses
    .filter(e => (e.category || '').toUpperCase() !== 'GAJI')
    .reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const totalExpense = totalCoachExp + totalOpsExp;
  const netProfit = totalIncome - totalExpense;

  // Helper agar teks aman di dalam sel CSV (menggunakan pemisah titik koma ';' untuk Excel Indonesia)
  const esc = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const row = (arr) => arr.map(esc).join(';');

  const lines = [];

  // Baris khusus agar Excel otomatis memisahkan kolom berdasarkan titik koma (;)
  lines.push('sep=;');

  // --- JUDUL & RINGKASAN ---
  lines.push(row(['LAPORAN SPP & KEUANGAN MARABUNTA SWIMMING CLUB']));
  lines.push(row(['Periode', periodLabel]));
  lines.push(row(['Tanggal Ekspor', new Date().toLocaleDateString('id-ID')]));
  lines.push('');

  // --- TABEL 1: RINGKASAN KEUANGAN ---
  lines.push(row(['RINGKASAN KEUANGAN', 'NOMINAL (Rp)']));
  lines.push(row(['Total Atlet', athletes.length]));
  lines.push(row(['Atlet Sudah Lunas', paidAthletes.length]));
  lines.push(row(['Atlet Belum Lunas', athletes.length - paidAthletes.length]));
  lines.push(row(['Total Pemasukan SPP', totalIncome]));
  lines.push(row(['Pengeluaran Gaji Pelatih', totalCoachExp]));
  lines.push(row(['Pengeluaran Operasional', totalOpsExp]));
  lines.push(row(['Total Pengeluaran', totalExpense]));
  lines.push(row(['LABA BERSIH', netProfit]));
  lines.push('');

  // --- TABEL 2: DAFTAR PEMBAYARAN SPP ATLET ---
  lines.push(row(['DAFTAR PEMBAYARAN SPP ATLET']));
  lines.push(row(['No', 'Nama Atlet', 'Kelompok / Kelas', 'Status', 'Metode Bayar', 'Nominal (Rp)', 'Tanggal Bayar', 'Catatan']));

  athletes.forEach((a, idx) => {
    const method = typeof detectPaymentMethod === 'function' ? detectPaymentMethod(a) : (a.method || '');
    lines.push(row([
      idx + 1,
      a.name || '-',
      a.className || '-',
      a.status || 'BELUM LUNAS',
      method || '-',
      Number(a.amount) || 0,
      a.date || '-',
      a.note || ''
    ]));
  });
  lines.push('');

  // --- TABEL 3: RINCIAN PENGELUARAN KLUB ---
  lines.push(row(['RINCIAN PENGELUARAN KLUB']));
  lines.push(row(['No', 'Tanggal', 'Kategori', 'Keterangan', 'Nominal (Rp)']));

  if (expenses.length === 0) {
    lines.push(row(['-', '-', '-', 'Belum ada pengeluaran bulan ini', 0]));
  } else {
    expenses.forEach((e, idx) => {
      lines.push(row([
        idx + 1,
        e.date || '-',
        e.category || 'OPERASIONAL',
        e.description || '-',
        Number(e.amount) || 0
      ]));
    });
  }

  // Tambahkan UTF-8 BOM (\uFEFF) agar karakter & format terbaca benar di Microsoft Excel
  const csvContent = '\uFEFF' + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `Laporan_SPP_Marabunta_${key}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  if (typeof showToast === 'function') {
    showToast(`Laporan CSV ${periodLabel} berhasil diunduh`);
  }
}

// Sambungkan otomatis ke tombol ekspor CSV (sesuaikan ID tombol jika berbeda)
document.getElementById('btnExportCSV')?.addEventListener('click', exportMonthlyCSV);

// =======================================================
// UI/UX: PROGRESS BAR, SKELETON, TRANSISI & HIGHLIGHT
// =======================================================

// 1. Update Progress Bar SPP Visual setiap kali renderSummary() jalan
function updateSppProgressBar() {
  const list = getCurrentAthletes();
  if (!list) return;

  const scoped = selectedClass === 'ALL' ? list : list.filter(a => a.className === selectedClass);
  const total = scoped.length;
  const paid = scoped.filter(a => a.status === 'LUNAS').length;
  const pct = total > 0 ? Math.round((paid / total) * 100) : 0;

  const fillEl = document.getElementById('sppProgressFill');
  const textEl = document.getElementById('sppProgressText');

  if (fillEl) fillEl.style.width = `${pct}%`;
  if (textEl) textEl.textContent = `${pct}% (${paid} / ${total} atlet)`;
}

const _origRenderSummaryForUI = renderSummary;
renderSummary = function() {
  _origRenderSummaryForUI();
  updateSppProgressBar();
};

// 2. Transisi halus setiap kali pindah tab (Bulanan / Pengeluaran / Tahunan)
if (typeof switchView === 'function') {
  const _origSwitchView = switchView;
  switchView = function(view) {
    _origSwitchView(view);
    const map = {
      MONTHLY: 'monthlyViewContainer',
      YEARLY: 'yearlyViewContainer',
      EXPENSES: 'expensesViewContainer'
    };
    const el = document.getElementById(map[view]);
    if (el) {
      el.classList.remove('view-animate');
      void el.offsetWidth; // trigger ulang animasi
      el.classList.add('view-animate');
    }
  };
}

// 3. Helper efek Skeleton Loading saat pertama kali tarik data
function showAthletesSkeleton(show) {
  const sk = document.getElementById('athletesSkeleton');
  if (!sk) return;
  sk.classList.toggle('hidden', !show);
}

// Tampilkan skeleton sesaat saat baru mulai memuat halaman (hilang otomatis saat data ada)
showAthletesSkeleton(true);
const _origRenderListForUI = renderAthletesList;
renderAthletesList = function() {
  _origRenderListForUI();
  showAthletesSkeleton(false);
};

// 4. Efek highlight hijau lembut saat baris atlet diklik / di-update
let lastUpdatedAthleteId = null;

document.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const row = btn.closest('[data-id], tr');
  if (row && row.dataset.id) {
    lastUpdatedAthleteId = row.dataset.id;
    setTimeout(() => {
      const updatedEl = document.querySelector(`[data-id="${lastUpdatedAthleteId}"]`);
      if (updatedEl) {
        updatedEl.classList.remove('row-updated-flash');
        void updatedEl.offsetWidth;
        updatedEl.classList.add('row-updated-flash');
      }
    }, 80);
  }
});

// =======================================================
// FUNGSI HIGHLIGHT BARIS YANG BARU DIUPDATE
// =======================================================
function flashUpdatedRow(id) {
  if (!id) return;
  setTimeout(() => {
    document.querySelectorAll(`[data-id="${id}"]`).forEach((el) => {
      el.classList.remove('row-updated-flash');
      void el.offsetWidth;
      el.classList.add('row-updated-flash');
    });
  }, 80);
}

// =======================================================
// MODAL KONFIRMASI HAPUS KUSTOM (PENGGANTI confirm())
// =======================================================
const deleteConfirmModal = document.getElementById('deleteConfirmModal');
let pendingDeleteAction = null;

function openDeleteConfirmModal({ title, desc, onConfirm }) {
  if (!deleteConfirmModal) return;
  document.getElementById('deleteConfirmTitle').textContent = title || 'Hapus Data?';
  document.getElementById('deleteConfirmDesc').textContent = desc || 'Tindakan ini tidak dapat dibatalkan.';
  pendingDeleteAction = onConfirm;
  deleteConfirmModal.classList.remove('hidden');
  deleteConfirmModal.classList.add('flex');
}

function closeDeleteConfirmModal() {
  if (!deleteConfirmModal) return;
  deleteConfirmModal.classList.add('hidden');
  deleteConfirmModal.classList.remove('flex');
  pendingDeleteAction = null;
}

document.getElementById('btnCancelDelete')?.addEventListener('click', closeDeleteConfirmModal);
deleteConfirmModal?.addEventListener('click', (e) => {
  if (e.target === deleteConfirmModal) closeDeleteConfirmModal();
});
document.getElementById('btnConfirmDelete')?.addEventListener('click', () => {
  if (typeof pendingDeleteAction === 'function') pendingDeleteAction();
  closeDeleteConfirmModal();
});

// =======================================================
// INDIKATOR SCROLL SHADOW PADA HEADER TABEL
// =======================================================
document.querySelectorAll('.table-scroll-container').forEach((container) => {
  container.addEventListener('scroll', () => {
    container.classList.toggle('is-scrolled', container.scrollTop > 4);
  }, { passive: true });
});

// =======================================================
// FITUR RIWAYAT TRANSAKSI PER ATLET (MULTI-BULAN)
// =======================================================
const athleteHistoryModal = document.getElementById('athleteHistoryModal');

function openAthleteHistoryModal(athleteName) {
  if (!athleteHistoryModal || !athleteName) return;

  const targetNorm = athleteName.trim().toUpperCase();
  const keys = Object.keys(periodsDB).sort().reverse(); // Bulan terbaru di atas
  const records = [];
  let latestClass = '-';

  keys.forEach((key) => {
    const list = periodsDB[key] || [];
    const found = list.find(a => a.name.trim().toUpperCase() === targetNorm);
    if (found) {
      if (latestClass === '-') latestClass = found.className;
      records.push({ periodKey: key, ...found });
    }
  });

  const paidRecords = records.filter(r => r.status === 'LUNAS');
  const unpaidCount = records.length - paidRecords.length;
  const totalPaid = paidRecords.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);

  document.getElementById('historyAthleteName').textContent = athleteName;
  document.getElementById('historyAthleteClass').textContent = `Kelas Terakhir: ${latestClass} • ${records.length} periode tercatat`;
  document.getElementById('historyPaidCount').textContent = `${paidRecords.length} Bln`;
  document.getElementById('historyUnpaidCount').textContent = `${unpaidCount} Bln`;
  document.getElementById('historyTotalAmount').textContent = formatRupiah(totalPaid);

  const listEl = document.getElementById('historyTimelineList');
  if (records.length === 0) {
    listEl.innerHTML = `<p class="text-sm text-slate-400 text-center py-6">Belum ada riwayat transaksi untuk atlet ini.</p>`;
  } else {
    listEl.innerHTML = records.map((r, idx) => {
      const isPaid = r.status === 'LUNAS';
      const method = typeof detectPaymentMethod === 'function' ? detectPaymentMethod(r) : (r.method || '');
      return `
        <div style="animation-delay: ${Math.min(idx, 10) * 45}ms" class="stagger-item flex items-start justify-between gap-3 p-3 rounded-2xl border ${isPaid ? 'border-emerald-200 bg-emerald-50/30' : 'border-rose-200 bg-rose-50/30'}">
          <div class="min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-extrabold text-sm text-slate-900">${formatPeriodLabel(r.periodKey)}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                ${isPaid ? 'LUNAS' : 'BELUM'}
              </span>
              ${method ? `<span class="px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 text-[10px] font-bold">${escapeHtml(method)}</span>` : ''}
            </div>
            <p class="text-xs text-slate-500 mt-1">
              ${escapeHtml(r.className)} • Tgl: ${escapeHtml(r.date || '-')}
            </p>
            ${r.note ? `<p class="text-[11px] text-slate-600 italic mt-0.5">${escapeHtml(r.note)}</p>` : ''}
          </div>
          <div class="text-right shrink-0">
            <span class="font-extrabold text-sm ${isPaid ? 'text-emerald-700' : 'text-slate-400'}">
              ${isPaid ? formatRupiah(r.amount) : 'Rp0'}
            </span>
          </div>
        </div>
      `;
    }).join('');
  }

  athleteHistoryModal.classList.remove('hidden');
  athleteHistoryModal.classList.add('flex');
}

function closeAthleteHistoryModal() {
  if (!athleteHistoryModal) return;
  athleteHistoryModal.classList.add('hidden');
  athleteHistoryModal.classList.remove('flex');
}

document.getElementById('btnCloseHistoryModal')?.addEventListener('click', closeAthleteHistoryModal);
document.getElementById('btnCloseHistoryFooter')?.addEventListener('click', closeAthleteHistoryModal);
athleteHistoryModal?.addEventListener('click', (e) => {
  if (e.target === athleteHistoryModal) closeAthleteHistoryModal();
});

// Buka riwayat saat nama atlet diklik di Kartu Mobile atau Tabel Desktop
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-history]');
  if (!trigger) return;
  openAthleteHistoryModal(trigger.getAttribute('data-open-history'));
});

// =======================================================
// CETAK LAPORAN PDF PER KELAS (mode: 'ALL' | 'UNPAID')
// =======================================================
function generateClassReportPDF(className, mode = 'ALL') {
  if (!window.jspdf) {
    alert('Library PDF (jsPDF) belum termuat. Pastikan koneksi internet aktif.');
    return;
  }

  const list = getCurrentAthletes() || [];
  const members = list.filter(a => a.className === className);
  if (members.length === 0) {
    showToast(`Tidak ada data atlet di kelas ${className}`);
    return;
  }

  const onlyUnpaid = mode === 'UNPAID';
  const paid = members.filter(a => a.status === 'LUNAS');
  const unpaid = members.filter(a => a.status !== 'LUNAS');

  if (onlyUnpaid && unpaid.length === 0) {
    showToast(`Hebat! Semua atlet di kelas ${className} sudah LUNAS 🎉`);
    return;
  }

  const totalCollected = paid.reduce((sum, a) => sum + (Number(a.amount) || 0), 0);
  const periodLabel = formatPeriodLabel(getPeriodKey());

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW = 210;
  const marginX = 12;
  const contentW = pageW - marginX * 2;
  let y = 12;

  function drawPageHeader() {
    // Warna header: Merah rose jika khusus tunggakan, Biru sky jika lengkap
    if (onlyUnpaid) {
      doc.setFillColor(190, 18, 60); // rose-700
    } else {
      doc.setFillColor(12, 74, 110); // sky-900
    }
    doc.rect(0, 0, pageW, 24, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('MARABUNTA SWIMMING CLUB', marginX, 10);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    const subtitle = onlyUnpaid
      ? `DAFTAR TUNGGAKAN SPP (BELUM LUNAS) — ${className.toUpperCase()}`
      : `LAPORAN STATUS SPP PER KELAS — ${className.toUpperCase()}`;
    doc.text(subtitle, marginX, 16);
    doc.text(`Periode: ${periodLabel}`, pageW - marginX, 10, { align: 'right' });
    doc.text(`Cetak: ${getTodayFormatted()}`, pageW - marginX, 16, { align: 'right' });
    y = 32;
  }

  function checkPageBreak(needed = 8) {
    if (y + needed > 282) {
      doc.addPage();
      y = 16;
    }
  }

  function clip(text, maxLen) {
    const s = String(text || '-');
    return s.length > maxLen ? s.slice(0, maxLen - 2) + '..' : s;
  }

  drawPageHeader();

  // --- Kotak Ringkasan KPI ---
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(marginX, y, contentW, 18, 2, 2, 'FD');

  const kpis = onlyUnpaid
    ? [
        { label: 'TOTAL ATLET', val: `${members.length} Orang`, color: [30, 41, 59] },
        { label: 'BELUM LUNAS', val: `${unpaid.length} Orang`, color: [225, 29, 72] },
        { label: 'SUDAH LUNAS', val: `${paid.length} Orang`, color: [5, 150, 105] },
        { label: 'PERSENTASE LUNAS', val: `${Math.round((paid.length / members.length) * 100)}%`, color: [3, 105, 161] }
      ]
    : [
        { label: 'TOTAL ATLET', val: `${members.length} Orang`, color: [30, 41, 59] },
        { label: 'SUDAH LUNAS', val: `${paid.length} Orang`, color: [5, 150, 105] },
        { label: 'BELUM LUNAS', val: `${unpaid.length} Orang`, color: [225, 29, 72] },
        { label: 'TOTAL TERKUMPUL', val: formatRupiah(totalCollected), color: [3, 105, 161] }
      ];

  const colW = contentW / 4;
  kpis.forEach((k, i) => {
    const x = marginX + i * colW + 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139);
    doc.text(k.label, x, y + 6.5);
    doc.setFontSize(10.5);
    doc.setTextColor(...k.color);
    doc.text(k.val, x, y + 13.5);
  });
  y += 25;

  function drawSectionTable(title, rows, badgeColor) {
    checkPageBreak(18);

    doc.setFillColor(...badgeColor);
    doc.roundedRect(marginX, y, contentW, 7, 1.5, 1.5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text(`${title} (${rows.length} Atlet)`, marginX + 3, y + 4.8);
    y += 9;

    if (rows.length === 0) {
      doc.setTextColor(100, 116, 139);
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.text('Tidak ada data pada bagian ini.', marginX + 2, y + 3);
      y += 10;
      return;
    }

    const cols = [
      { label: 'No', x: marginX + 2 },
      { label: 'Nama Atlet', x: marginX + 12 },
      { label: 'Nominal', x: marginX + 86 },
      { label: 'Tgl Bayar', x: marginX + 114 },
      { label: 'Metode', x: marginX + 136 },
      { label: 'Catatan', x: marginX + 154 }
    ];

    doc.setFillColor(241, 245, 249);
    doc.rect(marginX, y, contentW, 6.5, 'F');
    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    cols.forEach(c => doc.text(c.label, c.x, y + 4.4));
    y += 6.5;

    rows.forEach((a, idx) => {
      checkPageBreak(6.5);
      if (idx % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(marginX, y, contentW, 6, 'F');
      }
      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);

      const method = typeof detectPaymentMethod === 'function' ? detectPaymentMethod(a) : (a.method || '');
      doc.text(String(idx + 1), cols[0].x, y + 4.1);
      doc.setFont('helvetica', 'bold');
      doc.text(clip(a.name, 38), cols[1].x, y + 4.1);
      doc.setFont('helvetica', 'normal');
      doc.text(a.status === 'LUNAS' ? formatRupiah(a.amount) : 'Rp0', cols[2].x, y + 4.1);
      doc.text(clip(a.date || '-', 12), cols[3].x, y + 4.1);
      doc.text(clip(method || '-', 9), cols[4].x, y + 4.1);
      doc.text(clip(a.note || '-', 20), cols[5].x, y + 4.1);

      doc.setDrawColor(226, 232, 240);
      doc.line(marginX, y + 6, pageW - marginX, y + 6);
      y += 6;
    });

    y += 7;
  }

  // Jika mode 'UNPAID', hanya gambar tabel Belum Lunas saja
  if (!onlyUnpaid) {
    drawSectionTable('SUDAH MEMBAYAR (LUNAS)', paid, [5, 150, 105]);
  }
  drawSectionTable('BELUM MEMBAYAR (BELUM LUNAS)', unpaid, [225, 29, 72]);

  // Footer tanda tangan
  checkPageBreak(22);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(`Malang, ${getTodayFormatted()}`, pageW - marginX - 20, y + 4, { align: 'center' });
  doc.setFont('helvetica', 'bold');
  doc.text('Pengurus / Bendahara', pageW - marginX - 20, y + 20, { align: 'center' });

  const safeClass = className.replace(/\s+/g, '_');
  const filePrefix = onlyUnpaid ? 'Tunggakan_SPP' : 'Laporan_SPP';
  doc.save(`${filePrefix}_${safeClass}_${getPeriodKey()}.pdf`);
  showToast(
    onlyUnpaid
      ? `PDF Tunggakan ${className} berhasil diunduh!`
      : `Laporan PDF ${className} berhasil diunduh!`
  );
}