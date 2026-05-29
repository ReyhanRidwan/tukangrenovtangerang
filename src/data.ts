/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { IMAGES } from './constants/images';
import { ProjectData, ServiceData, TestimonyData, FAQItem } from './types';

export const PROJECTS: ProjectData[] = [
  {
    id: 'project-1',
    name: 'Renovasi Total & Facade Modern Japandi',
    category: 'Renovasi Rumah',
    beforeImg: IMAGES.projects.project1.before,
    afterImg: IMAGES.projects.project1.after,
    gallery: IMAGES.projects.project1.gallery,
    challenge: 'Membongkar struktur atap lapuk berumur 20 tahun yang sudah bocor parah, dengan layout interior asli yang tertutup, gelap, serta pengap tanpa adanya masuknya cahaya matahari langsung.',
    solution: 'Pemberian struktur baru dengan pembesaran ruang tamu menggunakan plat mezzanine besi WF, memasang sirkulasi atap double-skylight bergaya Japandi minimalis modern, serta pembersihan tata saluran air kotor secara total.',
    cost: 'Rp 380.000.000',
    duration: '2.5 Bulan',
    location: 'Pamulang Indah, Tangerang Selatan'
  },
  {
    id: 'project-2',
    name: 'Pembangunan Rumah Mewah Minimalis Tropis',
    category: 'Bangun Baru',
    beforeImg: IMAGES.projects.project2.before,
    afterImg: IMAGES.projects.project2.after,
    gallery: IMAGES.projects.project2.gallery,
    challenge: 'Kondisi tanah berkontur miring tajam ke arah drainase sekunder dengan risiko erosi tinggi, ditambah keinginan owner untuk memiliki fasad tinggi ber-aesthetic kaca tanpa menimbulkan hawa panas di dalam.',
    solution: 'Menerapkan konstruksi pondasi cerucuk dikombinasi fondasi cakar ayam kokoh dengan dinding penahan tanah beton bertulang. Bagian fasad dilengkapi dengan kaca tempered jenis low-E untuk mencegah radiasi panas matahari berlebih.',
    cost: 'Rp 950.000.000',
    duration: '5.5 Bulan',
    location: 'Puri Bintaro, Tangerang Selatan'
  },
  {
    id: 'project-3',
    name: 'Transformasi Interior & Dapur Skandinavia',
    category: 'Interior & Dapur',
    beforeImg: IMAGES.projects.project3.before,
    afterImg: IMAGES.projects.project3.after,
    gallery: IMAGES.projects.project3.gallery,
    challenge: 'Ruang dapur lama berukuran 2x3 meter sangat sempit dan terisolasi dari ruang utama, sehingga sirkulasi udara memasak tertumpuk dan mencemari tirai-tirai rumah.',
    solution: 'Konsep open-layout kitchen dengan membongkar sekat tembok masonry non-struktural, digantikan kitchen island multifungsi bergaya Skandinavia bercat duco abu-abu serta cooker hood buangan langsung ke luar.',
    cost: 'Rp 145.000.000',
    duration: '1 Bulan',
    location: 'Bakti Jaya, Setu, Tangerang Selatan'
  }
];

export const SERVICES: ServiceData[] = [
  {
    id: 'service-1',
    title: 'BANGUN RUMAH BARU',
    iconName: 'Home',
    image: IMAGES.services.bangunBaru,
    description: 'Kami membangun rumah impian Anda secara komprehensif mulai dari lahan kosong hingga serah terima kunci. Seluruh aspek perencanaan sipil, struktur baja, pembesian, cor beton, pemasangan dinding Bata Merah, hingga pekerjaan finishing cat premium dimonitor detail.',
    features: [
      'Gratis Perencanaan Denah 2D & Model 3D Renders',
      'Analisis struktur berkekuatan tinggi anti-retak struktur',
      'Penyusunan RAB rinci transparan tanpa biaya tidak terduga',
      'Pengawasan proyek harian oleh mandor dan arsitek berlisensi',
      'Garansi konstruksi struktural tertulis selama 12 Bulan'
    ]
  },
  {
    id: 'service-2',
    title: 'RENOVASI TOTAL / PARSIAL',
    iconName: 'Wrench',
    image: IMAGES.services.renovasi,
    description: 'Mulai dari perbaikan atap bocor, peninggian plafon, pengecatan dinding lembab, pemasangan keramik atau granite tile presisi, hingga perombakan fasad modern. Kami mengembalikan fungsionalitas dan meningkatkan nilai jual aset hunian Anda secara dramatis.',
    features: [
      'Solusi waterproofing membran bakar anti-bocor abadi',
      'Pemasangan dak cor beton lantai 2 menggunakan wiremesh',
      'Penggantian kusen kayu lapuk ke kusen Aluminium premium',
      'Insulasi suhu ruangan & peredam suara atap modern',
      'Bekerja rapi, meminimalisir debu, dan menjaga keamanan lingkungan'
    ]
  },
  {
    id: 'service-3',
    title: 'ARSITEKTUR & DESAIN INTERIOR',
    iconName: 'PenTool',
    image: IMAGES.services.arsitektur,
    description: 'Gabungan estetika ruang visual dan efisiensi fungsional. Layanan desain arsitektural lengkap termaksud pembuatan detail kerja konstruksi (DED) untuk kemudahan pengurusan Persetujuan Bangunan Gedung (PBG-IMB) beserta rendering interior 3D yang megah.',
    features: [
      'Visualisasi render 3D resolusi tinggi sudut komplit',
      'Pemanfaatan ventilasi udara silang (cross-ventilation) alami',
      'Desain furnitur built-in fungsional (wardrobe, kitchen set)',
      'Sistem pencahayaan ambient light & tata saklar terencana',
      'Konsultasi kombinasi warna dinding & pemilihan material hemat energi'
    ]
  },
  {
    id: 'service-4',
    title: 'KONSTRUKSI SIPIL PELENGKAP',
    iconName: 'Cpu',
    image: IMAGES.services.sipilLainnya,
    description: 'Pengerjaan infrastruktur sipil pendukung untuk menambah kenyamanan lingkungan berteduh Anda. Kami menangani pengerjaan carport batu sikat, kanopi tempered glass modern, pagar minimalis berstruktur kuat, tangki resapan, hingga septic tank bio-filter.',
    features: [
      'Pagar baja hollow anti karat & pengerjaan las premium',
      'Kanopi gantung dengan atap solarflat atau kaca tempered',
      'Saluran drainase beton pracetak anti-mampet',
      'Paving block berkualitas tinggi untuk area parkir mobil',
      'Pekerjaan taman minimalis dengan relief batu alam'
    ]
  }
];

export const TESTIMONIALS: TestimonyData[] = [
  {
    id: 't-1',
    name: 'Bapak Ir. Agus Prasetyo',
    role: 'Pemilik Rumah Modern BSD',
    text: 'Sangat puas dengan kualitas bangunan dari Tukang Renovasi Tangerang. Fondasi cakar ayam dikerjakan sangat kokoh, pengerjaan pemasangan keramik sangat rapi dan lurus presisi. Mandor proyek sangat aktif kirim laporan harian di WA.',
    rating: 5,
    project: 'Membangun Rumah Baru'
  },
  {
    id: 't-2',
    name: 'Ibu Dr. Riana Sitorus',
    role: 'Pemilik Klinik Pratama Pamulang',
    text: 'Renovasi klinik saya selesai tepat waktu bahkan lebih cepat 1 minggu dari jadwal target. Anggaran yang diajukan di awal dipegang teguh tanpa adanya biaya siluman atau tambahan aneh-aneh. Rekomendasi utama untuk wilayah Tangsel!',
    rating: 5,
    project: 'Renovasi Total Klinik & Kamar Mandi'
  },
  {
    id: 't-3',
    name: 'Bapak Gunawan Saputra',
    role: 'Pengusaha Muda Setu',
    text: 'Dapur Skandinavia impian istri saya terwujud dengan sempurna. Mulanya sempat ragu pengerjaan interior, tetapi arsitek mereka mampu mendesain kitchen island yang elegan dan sangat fungsional. Pelayanan ramah bintang lima!',
    rating: 5,
    project: 'Desain & Konstruksi Kitchen Set'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah survei lokasi dan konsultasi awal dikenakan biaya?',
    answer: 'Sama sekali TIDAK. Layanan survei lokasi pengukuran lapangan, diskusi konsep tata letak, dan pengajuan penawaran Rencana Anggaran Biaya (RAB) adalah GRATIS tanpa ikatan untuk seluruh wilayah Tangerang Selatan dan sekitarnya.',
    category: 'layanan'
  },
  {
    id: 'faq-2',
    question: 'Area daerah mana saja yang dicakup oleh Tukang Renovasi Tangerang?',
    answer: 'Fokus pengerjaan kami meliputi seluruh kelurahan di Tangerang Selatan seperti Pamulang, Setu, Ciputat, BSD, Serpong, Serpong Utara, Pondok Aren dan sekitarnya. Kami juga melayani area tetangga seperti Depok, Sawangan, BSD City, Gading Serpong, dan Jakarta Selatan untuk konstruksi berskala sedang-panel.',
    category: 'layanan'
  },
  {
    id: 'faq-3',
    question: 'Bagaimana cara menjamin harga tidak membengkak di tengah pengerjaan?',
    answer: 'Kami mengikat kerja sama melalui Surat Perjanjian Kerja (SPK) yang menyertakan rincian material and biaya pengerjaan secara detail. Seluruh rincian volume sudah terkunci. Harga tidak akan naik kecuali ada perintah tertulis dari Anda untuk perubahan spesifikasi bahan atau penambahan pekerjaan baru.',
    category: 'biaya'
  },
  {
    id: 'faq-4',
    question: 'Bagaimana metode dan termin pembayaran yang diterapkan?',
    answer: 'Pembayaran bersifat fleksibel menggunakan termin (termyn) proporsional sesuai prestasi capaian persentase kerja fisik di lapangan (misalnya DP 30%, Termin ke-2 saat struktur beton selesai 30%, Termin ke-3 selesai dinding plasteran 30%, dan retensi pemeliharaan 10% setelah serah kunci).',
    category: 'biaya'
  },
  {
    id: 'faq-5',
    question: 'Berapa lama rata-rata durasi pengerjaan bangun dan renovasi rumah?',
    answer: 'Untuk pembangunan baru dari lahan kosong berkisar antara 4 - 6 bulan untuk tipe standard-medium mewah. Sementara renovasi atap maupun fasad sedang berkisar antara 2 - 4 minggu. Jadwal rincinya dilampirkan dalam timeline Kurva-S yang realistis.',
    category: 'waktu'
  },
  {
    id: 'faq-6',
    question: 'Apakah pekerjaan konstruksi ini dilindungi oleh garansi resmi?',
    answer: 'Tentu saja! Kepercayaan Anda adalah aset utama kami. Setiap proyek yang dikerjakan dilindungi garansi struktural resmi (atap bocor, retak dinding utama, amblas lantai tegel) selama 3 hingga 6 bulan setelah serah terima fisik kunci dilakukan.',
    category: 'waktu'
  }
];
