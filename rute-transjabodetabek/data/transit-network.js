// Jabodetabek Multimodal Transit Network Data (KRL Commuter Line, KAI Bandara, TransJakarta BRT)
// Coordinates are geographically aligned with Greater Jakarta (Jabodetabek).

window.TRANSIT_DATA = (function () {
  const NODES = {
    // --- KRL & KAI STATIONS ---
    st_kota: {
      id: "st_kota",
      name: "Stasiun Jakarta Kota",
      area: "Kota Tua, Jakarta Barat",
      type: "krl",
      lat: -6.1376,
      lng: 106.8146,
      tip: "Pintu Selatan langsung terhubung ke Halte TransJakarta Kota & kawasan Kota Tua."
    },
    st_kampung_bandan: {
      id: "st_kampung_bandan",
      name: "Stasiun Kampung Bandan",
      area: "Ancol, Jakarta Utara",
      type: "krl",
      lat: -6.1326,
      lng: 106.8285,
      tip: "Transit Lin Cikarang (peron bawah/atas) dan Lin Tanjung Priok."
    },
    st_jayakarta: {
      id: "st_jayakarta",
      name: "Stasiun Jayakarta",
      area: "Mangga Besar, Jakarta Barat",
      type: "krl",
      lat: -6.1414,
      lng: 106.8232,
      tip: "Akses cepat ke kawasan Glodok & Mangga Besar."
    },
    st_mangga_besar: {
      id: "st_mangga_besar",
      name: "Stasiun Mangga Besar",
      area: "Sawah Besar, Jakarta Pusat",
      type: "krl",
      lat: -6.1497,
      lng: 106.8270,
      tip: "Dekat Jl. Mangga Besar Raya."
    },
    st_sawah_besar: {
      id: "st_sawah_besar",
      name: "Stasiun Sawah Besar",
      area: "Sawah Besar, Jakarta Pusat",
      type: "krl",
      lat: -6.1604,
      lng: 106.8276,
      tip: "Dekat Pasar Baru; keluar arah barat menuju Koridor 1 Harmoni."
    },
    st_juanda: {
      id: "st_juanda",
      name: "Stasiun Juanda",
      area: "Gambir, Jakarta Pusat",
      type: "krl",
      lat: -6.1669,
      lng: 106.8305,
      tip: "Akses JPO langsung ke Masjid Istiqlal & Halte TransJakarta Juanda."
    },
    st_gambir: {
      id: "st_gambir",
      name: "Stasiun Gambir (KAI)",
      area: "Medan Merdeka, Jakarta Pusat",
      type: "kai",
      lat: -6.1767,
      lng: 106.8306,
      tip: "Hub KA Jarak Jauh & Bus DAMRI Bandara; jalan kaki ke Halte Monas / Gambir 2."
    },
    st_gondangdia: {
      id: "st_gondangdia",
      name: "Stasiun Gondangdia",
      area: "Menteng, Jakarta Pusat",
      type: "krl",
      lat: -6.1859,
      lng: 106.8326,
      tip: "Akses terdekat ke kawasan Menteng, Sabang & Thamrin Timur."
    },
    st_cikini: {
      id: "st_cikini",
      name: "Stasiun Cikini",
      area: "Cikini, Jakarta Pusat",
      type: "krl",
      lat: -6.1984,
      lng: 106.8413,
      tip: "Dekat Taman Ismail Marzuki & RSCM/FKUI Salemba."
    },
    st_manggarai: {
      id: "st_manggarai",
      name: "Stasiun Manggarai (Hub Sentral)",
      area: "Tebet, Jakarta Selatan",
      type: "hub",
      lat: -6.2099,
      lng: 106.8502,
      tip: "Hub utama KRL: Peron 10-12 (Lt. 2) untuk Lin Bogor, Peron 6-7 (Lt. 1) untuk Lin Cikarang/Sudirman, & peron khusus KA Bandara."
    },
    st_tebet: {
      id: "st_tebet",
      name: "Stasiun Tebet",
      area: "Tebet, Jakarta Selatan",
      type: "krl",
      lat: -6.2260,
      lng: 106.8583,
      tip: "Tersedia Mikrotrans JakLingko (JAK18/JAK43) langsung ke Kuningan, Kota Kasablanka & Tebet Eco Park."
    },
    st_cawang: {
      id: "st_cawang",
      name: "Stasiun Cawang",
      area: "Cawang, Jakarta Selatan",
      type: "hub",
      lat: -6.2426,
      lng: 106.8588,
      tip: "Terintegrasi langsung via skybridge dengan Halte TransJakarta Cikoko Stasiun Cawang (Koridor 9) & LRT Cikoko."
    },
    st_duren_kalibata: {
      id: "st_duren_kalibata",
      name: "Stasiun Duren Kalibata",
      area: "Kalibata, Jakarta Selatan",
      type: "krl",
      lat: -6.2554,
      lng: 106.8551,
      tip: "Keluar pintu barat langsung di depan Kalibata City & akses arah Mampang/Kemang."
    },
    st_pasar_minggu_baru: {
      id: "st_pasar_minggu_baru",
      name: "Stasiun Pasar Minggu Baru",
      area: "Pasar Minggu, Jakarta Selatan",
      type: "krl",
      lat: -6.2627,
      lng: 106.8518,
      tip: "Akses ke Jl. Raya Kalibata & Pejaten Timur."
    },
    st_pasar_minggu: {
      id: "st_pasar_minggu",
      name: "Stasiun Pasar Minggu",
      area: "Pasar Minggu, Jakarta Selatan",
      type: "krl",
      lat: -6.2844,
      lng: 106.8446,
      tip: "Terhubung angkutan pengumpan menuju Ragunan, Pejaten Village, & Cilandak."
    },
    st_tanjung_barat: {
      id: "st_tanjung_barat",
      name: "Stasiun Tanjung Barat",
      area: "Jagakarsa, Jakarta Selatan",
      type: "krl",
      lat: -6.3078,
      lng: 106.8389,
      tip: "Tersedia JPO menuju AEON Mall Tanjung Barat & akses Tol TB Simatupang."
    },
    st_lenteng_agung: {
      id: "st_lenteng_agung",
      name: "Stasiun Lenteng Agung",
      area: "Jagakarsa, Jakarta Selatan",
      type: "krl",
      lat: -6.3304,
      lng: 106.8350,
      tip: "Dekat Universitas Pancasila (sisi selatan) & ISIP."
    },
    st_ui: {
      id: "st_ui",
      name: "Stasiun Universitas Indonesia",
      area: "Beji, Depok",
      type: "krl",
      lat: -6.3607,
      lng: 106.8316,
      tip: "Keluar gerbang barat langsung menuju Halte Bus Kuning UI (Bikun) di dalam kampus."
    },
    st_pondok_cina: {
      id: "st_pondok_cina",
      name: "Stasiun Pondok Cina",
      area: "Margonda, Depok",
      type: "krl",
      lat: -6.3690,
      lng: 106.8322,
      tip: "Akses langsung ke Margo City, Depok Town Square & UI sisi timur."
    },
    st_depok_baru: {
      id: "st_depok_baru",
      name: "Stasiun Depok Baru",
      area: "Pancoran Mas, Depok",
      type: "krl",
      lat: -6.3912,
      lng: 106.8217,
      tip: "Terintegrasi Terminal Depok & ITC Depok."
    },
    st_depok: {
      id: "st_depok",
      name: "Stasiun Depok (Lama)",
      area: "Pancoran Mas, Depok",
      type: "krl",
      lat: -6.4048,
      lng: 106.8173,
      tip: "Banyak kereta keberangkatan awal menuju Jakarta Kota dari stasiun ini."
    },
    st_citayam: {
      id: "st_citayam",
      name: "Stasiun Citayam",
      area: "Citayam, Bogor",
      type: "krl",
      lat: -6.4488,
      lng: 106.8024,
      tip: "Percabangan rel menuju Bogor dan Nambo/Cibinong."
    },
    st_bogor: {
      id: "st_bogor",
      name: "Stasiun Bogor",
      area: "Bogor Tengah, Kota Bogor",
      type: "krl",
      lat: -6.5956,
      lng: 106.7905,
      tip: "Terminus selatan Lin Bogor; akses langsung ke Kebun Raya Bogor & BisKita Trans Pakuan."
    },

    // --- KRL LIN CIKARANG & SUDIMARA/SERPONG/TANGERANG ---
    st_sudirman: {
      id: "st_sudirman",
      name: "Stasiun Sudirman",
      area: "Dukuh Atas, Jakarta Pusat",
      type: "hub",
      lat: -6.2024,
      lng: 106.8234,
      tip: "Jalan kaki via Terowongan Kendal ke Halte TJ Dukuh Atas 1 & Stasiun MRT Dukuh Atas BNI."
    },
    st_bni_city: {
      id: "st_bni_city",
      name: "Stasiun BNI City (KA Bandara)",
      area: "Dukuh Atas, Jakarta Pusat",
      type: "kai",
      lat: -6.2010,
      lng: 106.8186,
      tip: "Stasiun utama KA Bandara Soekarno-Hatta di pusat Sudirman-Thamrin."
    },
    st_karet: {
      id: "st_karet",
      name: "Stasiun Karet",
      area: "Tanah Abang, Jakarta Pusat",
      type: "krl",
      lat: -6.2010,
      lng: 106.8162,
      tip: "Akses cepat ke kawasan Sudirman Tengah, Citywalk & Benhil."
    },
    st_tanah_abang: {
      id: "st_tanah_abang",
      name: "Stasiun Tanah Abang (Hub)",
      area: "Tanah Abang, Jakarta Pusat",
      type: "hub",
      lat: -6.1858,
      lng: 106.8109,
      tip: "Hub transfer Lin Cikarang dan Lin Rangkasbitung (Serpong). Peron 5-6 ke Serpong, Peron 2-3 ke Sudirman/Manggarai."
    },
    st_duri: {
      id: "st_duri",
      name: "Stasiun Duri (Hub)",
      area: "Tambora, Jakarta Barat",
      type: "hub",
      lat: -6.1553,
      lng: 106.8012,
      tip: "Hub transit Lin Cikarang, Lin Tangerang (Peron 3-4) & KA Bandara."
    },
    st_angke: {
      id: "st_angke",
      name: "Stasiun Angke",
      area: "Tambora, Jakarta Barat",
      type: "krl",
      lat: -6.1444,
      lng: 106.8006,
      tip: "Stasiun antara Duri dan Kampung Bandan."
    },
    st_rajawali: {
      id: "st_rajawali",
      name: "Stasiun Rajawali",
      area: "Sawah Besar, Jakarta Pusat",
      type: "krl",
      lat: -6.1449,
      lng: 106.8365,
      tip: "Dekat JIExpo Kemayoran & Gunung Sahari."
    },
    st_kemayoran: {
      id: "st_kemayoran",
      name: "Stasiun Kemayoran",
      area: "Kemayoran, Jakarta Pusat",
      type: "krl",
      lat: -6.1618,
      lng: 106.8415,
      tip: "Akses ke kawasan Kemayoran & Garuda."
    },
    st_pasar_senen: {
      id: "st_pasar_senen",
      name: "Stasiun Pasar Senen (KRL/KAI)",
      area: "Senen, Jakarta Pusat",
      type: "hub",
      lat: -6.1743,
      lng: 106.8442,
      tip: "Terintegrasi Halte TransJakarta Senen (Koridor 2 & 5) via area terminal/underpass."
    },
    st_kramat: {
      id: "st_kramat",
      name: "Stasiun Kramat",
      area: "Senen, Jakarta Pusat",
      type: "krl",
      lat: -6.1939,
      lng: 106.8567,
      tip: "Dekat Jl. Percetakan Negara & Salemba Tengah."
    },
    st_pondok_jati: {
      id: "st_pondok_jati",
      name: "Stasiun Pondok Jati",
      area: "Matraman, Jakarta Timur",
      type: "krl",
      lat: -6.2089,
      lng: 106.8632,
      tip: "Dekat Kayu Manis & Utan Kayu."
    },
    st_jatinegara: {
      id: "st_jatinegara",
      name: "Stasiun Jatinegara (Hub)",
      area: "Jatinegara, Jakarta Timur",
      type: "hub",
      lat: -6.2151,
      lng: 106.8703,
      tip: "Persimpangan KRL Bekasi/Cikarang menuju Manggarai atau Pasar Senen; dekat Halte TJ St. Jatinegara 2."
    },
    st_matraman: {
      id: "st_matraman",
      name: "Stasiun Matraman",
      area: "Matraman, Jakarta Timur",
      type: "krl",
      lat: -6.2121,
      lng: 106.8602,
      tip: "Terintegrasi dekat Halte TJ Matraman Baru / Slamet Riyadi."
    },
    st_klender: {
      id: "st_klender",
      name: "Stasiun Klender",
      area: "Duren Sawit, Jakarta Timur",
      type: "krl",
      lat: -6.2133,
      lng: 106.9001,
      tip: "Dekat Halte TransJakarta Flyover Klender (Koridor 11)."
    },
    st_buaran: {
      id: "st_buaran",
      name: "Stasiun Buaran",
      area: "Duren Sawit, Jakarta Timur",
      type: "krl",
      lat: -6.2155,
      lng: 106.9234,
      tip: "Akses langsung dekat Halte TJ Flyover Radin Inten / Buaran."
    },
    st_cakung: {
      id: "st_cakung",
      name: "Stasiun Cakung",
      area: "Cakung, Jakarta Timur",
      type: "krl",
      lat: -6.2192,
      lng: 106.9522,
      tip: "Dekat Terminal Pulo Gebang (via JakLingko) & kawasan industri Pulogadung."
    },
    st_kranji: {
      id: "st_kranji",
      name: "Stasiun Kranji",
      area: "Bekasi Barat, Kota Bekasi",
      type: "krl",
      lat: -6.2242,
      lng: 106.9794,
      tip: "Dekat Pasar Kranji & akses ke Jl. Jenderal Sudirman Bekasi."
    },
    st_bekasi: {
      id: "st_bekasi",
      name: "Stasiun Bekasi",
      area: "Bekasi Selatan, Kota Bekasi",
      type: "krl",
      lat: -6.2363,
      lng: 106.9993,
      tip: "Keluar sisi utara ke Summarecon Bekasi; sisi selatan ke Alun-Alun & TransPatriot."
    },
    st_bekasi_timur: {
      id: "st_bekasi_timur",
      name: "Stasiun Bekasi Timur",
      area: "Bekasi Timur, Kota Bekasi",
      type: "krl",
      lat: -6.2403,
      lng: 107.0185,
      tip: "Dekat Terminal Bekasi & TransJakarta B21."
    },
    st_cikarang: {
      id: "st_cikarang",
      name: "Stasiun Cikarang",
      area: "Cikarang Utara, Kab. Bekasi",
      type: "krl",
      lat: -6.2554,
      lng: 107.1453,
      tip: "Terminus timur KRL Lin Cikarang."
    },

    // --- KRL LIN RANGKASBITUNG ---
    st_palmerah: {
      id: "st_palmerah",
      name: "Stasiun Palmerah",
      area: "Tanah Abang, Jakarta Pusat",
      type: "krl",
      lat: -6.2073,
      lng: 106.7975,
      tip: "Akses jalan kaki 8 menit ke Kompleks DPR/MPR & Senayan Utara (GBK Pintu 10)."
    },
    st_kebayoran: {
      id: "st_kebayoran",
      name: "Stasiun Kebayoran",
      area: "Kebayoran Lama, Jakarta Selatan",
      type: "hub",
      lat: -6.2372,
      lng: 106.7825,
      tip: "Terhubung Skybridge Kebayoran langsung ke Halte TJ Pasar Kebayoran Lama (Koridor 8) & Halte Velbak (Koridor 13)."
    },
    st_pondok_ranji: {
      id: "st_pondok_ranji",
      name: "Stasiun Pondok Ranji",
      area: "Ciputat Timur, Tangsel",
      type: "krl",
      lat: -6.2784,
      lng: 106.7453,
      tip: "Akses terdekat menuju Bintaro Sektor 2-4 & UIN Ciputat (via angkot)."
    },
    st_jurangmangu: {
      id: "st_jurangmangu",
      name: "Stasiun Jurangmangu",
      area: "Pondok Aren, Tangsel",
      type: "krl",
      lat: -6.2889,
      lng: 106.7294,
      tip: "Terhubung terowongan pejalan kaki langsung ke Bintaro Jaya Xchange Mall."
    },
    st_sudimara: {
      id: "st_sudimara",
      name: "Stasiun Sudimara",
      area: "Ciputat, Tangsel",
      type: "krl",
      lat: -6.2974,
      lng: 106.7128,
      tip: "Akses menuju Jombang & Bintaro Sektor 9."
    },
    st_rawa_buntu: {
      id: "st_rawa_buntu",
      name: "Stasiun Rawa Buntu",
      area: "Serpong, Tangsel",
      type: "krl",
      lat: -6.3142,
      lng: 106.6762,
      tip: "Akses shuttle BSD Link menuju The Breeze, ICE BSD & AEON Mall."
    },
    st_serpong: {
      id: "st_serpong",
      name: "Stasiun Serpong",
      area: "Serpong, Tangsel",
      type: "krl",
      lat: -6.3199,
      lng: 106.6653,
      tip: "Stasiun utama kawasan Serpong & Cisauk."
    },

    // --- KRL LIN TANGERANG & KA BANDARA ---
    st_grogol: {
      id: "st_grogol",
      name: "Stasiun Grogol",
      area: "Grogol Petamburan, Jakarta Barat",
      type: "krl",
      lat: -6.1621,
      lng: 106.7885,
      tip: "Dekat Universitas Trisakti, Untar & Halte TransJakarta Grogol (Koridor 3, 8, 9)."
    },
    st_pesing: {
      id: "st_pesing",
      name: "Stasiun Pesing",
      area: "Grogol Petamburan, Jakarta Barat",
      type: "krl",
      lat: -6.1613,
      lng: 106.7715,
      tip: "Dekat Jl. Daan Mogot & akses ke Green Ville / Tanjung Duren Barat."
    },
    st_rawa_buaya: {
      id: "st_rawa_buaya",
      name: "Stasiun Rawa Buaya",
      area: "Cengkareng, Jakarta Barat",
      type: "krl",
      lat: -6.1631,
      lng: 106.7235,
      tip: "Akses dekat Ring Road Barat & Halte TJ Rawa Buaya (Koridor 3)."
    },
    st_kalideres: {
      id: "st_kalideres",
      name: "Stasiun Kalideres",
      area: "Kalideres, Jakarta Barat",
      type: "krl",
      lat: -6.1656,
      lng: 106.7034,
      tip: "Dekat Jl. Daan Mogot KM 16 & Terminal Kalideres."
    },
    st_batu_ceper: {
      id: "st_batu_ceper",
      name: "Stasiun Batu Ceper",
      area: "Batuceper, Kota Tangerang",
      type: "hub",
      lat: -6.1717,
      lng: 106.6656,
      tip: "Berhenti untuk KRL Lin Tangerang & KA Bandara Soekarno-Hatta."
    },
    st_tangerang: {
      id: "st_tangerang",
      name: "Stasiun Tangerang",
      area: "Tangerang, Kota Tangerang",
      type: "krl",
      lat: -6.1765,
      lng: 106.6327,
      tip: "Terminus barat Lin Tangerang, dekat Pasar Lama & Alun-Alun Ahmad Yani."
    },
    st_bandara_soetta: {
      id: "st_bandara_soetta",
      name: "Stasiun Bandara Soekarno-Hatta",
      area: "Bandara Soetta, Tangerang",
      type: "kai",
      lat: -6.1257,
      lng: 106.6558,
      tip: "Terhubung Kalayang (Skytrain) gratis ke Terminal 1, 2, dan 3."
    },

    // --- TRANSJAKARTA BRT HALTE ---
    tj_blok_m: {
      id: "tj_blok_m",
      name: "Halte TransJakarta Blok M",
      area: "Kebayoran Baru, Jakarta Selatan",
      type: "tj",
      lat: -6.2442,
      lng: 106.7995,
      tip: "Terminal sentral Koridor 1 & rute pengumpan Selatan; jalur langsung ke Blok M Square."
    },
    tj_csw: {
      id: "tj_csw",
      name: "Halte TransJakarta CSW / ASEAN",
      area: "Kebayoran Baru, Jakarta Selatan",
      type: "hub",
      lat: -6.2397,
      lng: 106.7985,
      tip: "Hub Cakra Selaras Wahana: Lt. 1 (Koridor 1), Lt. 2 (MRT ASEAN), Lt. 5 (Koridor 13 layang)."
    },
    tj_bundaran_senayan: {
      id: "tj_bundaran_senayan",
      name: "Halte TJ Bundaran Senayan",
      area: "Senayan, Jakarta Selatan",
      type: "tj",
      lat: -6.2286,
      lng: 106.8012,
      tip: "Akses ke Senayan City, Plaza Senayan & ujung selatan Jl. Sudirman."
    },
    tj_gbk: {
      id: "tj_gbk",
      name: "Halte TJ Gelora Bung Karno (GBK)",
      area: "Senayan, Jakarta Pusat",
      type: "tj",
      lat: -6.2248,
      lng: 106.8058,
      tip: "Halte utama menuju kawasan SCBD (akses timur), FX Sudirman & Stadion GBK."
    },
    tj_polda: {
      id: "tj_polda",
      name: "Halte TJ Polda Metro Jaya",
      area: "SCBD / Semanggi, Jakarta Selatan",
      type: "tj",
      lat: -6.2219,
      lng: 106.8101,
      tip: "Paling dekat untuk jalan kaki masuk ke kawasan perkantoran SCBD & Pacific Place."
    },
    tj_semanggi: {
      id: "tj_semanggi",
      name: "Halte TJ Semanggi / Bendungan Hilir",
      area: "Semanggi, Jakarta Selatan",
      type: "hub",
      lat: -6.2189,
      lng: 106.8147,
      tip: "JPO penghubung Koridor 1 (Bendungan Hilir) dan Koridor 9 (Semanggi) di Simpang Susun Semanggi."
    },
    tj_karet: {
      id: "tj_karet",
      name: "Halte TJ Karet Sudirman",
      area: "Karet, Jakarta Selatan",
      type: "tj",
      lat: -6.2102,
      lng: 106.8206,
      tip: "Dekat WTC Sudirman & akses ke Mega Kuningan sisi barat."
    },
    tj_dukuh_atas: {
      id: "tj_dukuh_atas",
      name: "Halte TJ Dukuh Atas (1 & 2)",
      area: "Dukuh Atas, Jakarta Pusat",
      type: "hub",
      lat: -6.2008,
      lng: 106.8229,
      tip: "Titik temu Koridor 1, 4, 6 & akses jembatan pejalan kaki ke KRL Sudirman."
    },
    tj_tosari: {
      id: "tj_tosari",
      name: "Halte TJ Tosari",
      area: "Thamrin, Jakarta Pusat",
      type: "tj",
      lat: -6.1966,
      lng: 106.8230,
      tip: "Dekat Grand Indonesia & The Plaza."
    },
    tj_bundaran_hi: {
      id: "tj_bundaran_hi",
      name: "Halte TJ Bundaran HI Astra",
      area: "Thamrin, Jakarta Pusat",
      type: "tj",
      lat: -6.1932,
      lng: 106.8230,
      tip: "Akses langsung Plaza Indonesia, Grand Indonesia & Skydeck Bundaran HI."
    },
    tj_mh_thamrin: {
      id: "tj_mh_thamrin",
      name: "Halte TJ M.H. Thamrin",
      area: "Thamrin, Jakarta Pusat",
      type: "tj",
      lat: -6.1873,
      lng: 106.8230,
      tip: "Dekat Sarinah & Sabang."
    },
    tj_monas: {
      id: "tj_monas",
      name: "Halte TJ Monumen Nasional (Monas)",
      area: "Gambir, Jakarta Pusat",
      type: "hub",
      lat: -6.1763,
      lng: 106.8229,
      tip: "Titik temu Koridor 1, 2, dan 3; akses langsung pintu barat Monas & Balai Kota."
    },
    tj_harmoni: {
      id: "tj_harmoni",
      name: "Halte TJ Harmoni",
      area: "Harmoni, Jakarta Pusat",
      type: "hub",
      lat: -6.1656,
      lng: 106.8202,
      tip: "Simpul strategis Koridor 1, 2, 3, dan 8 menuju Barat, Timur, Utara, dan Selatan."
    },
    tj_glodok: {
      id: "tj_glodok",
      name: "Halte TJ Glodok",
      area: "Glodok, Jakarta Barat",
      type: "tj",
      lat: -6.1436,
      lng: 106.8153,
      tip: "Akses ke kawasan Pecinan Glodok & Pancoran Chinatown."
    },
    tj_kota: {
      id: "tj_kota",
      name: "Halte TJ Kota",
      area: "Kota Tua, Jakarta Barat",
      type: "hub",
      lat: -6.1371,
      lng: 106.8141,
      tip: "Tepat di depan Stasiun Jakarta Kota & Museum Fatahillah."
    },
    tj_gambir2: {
      id: "tj_gambir2",
      name: "Halte TJ Gambir 2 / Balai Kota",
      area: "Gambir, Jakarta Pusat",
      type: "tj",
      lat: -6.1790,
      lng: 106.8292,
      tip: "Akses terdekat menuju pintu selatan Stasiun Gambir."
    },
    tj_senen: {
      id: "tj_senen",
      name: "Halte TJ Senen Sentral",
      area: "Senen, Jakarta Pusat",
      type: "hub",
      lat: -6.1764,
      lng: 106.8414,
      tip: "Hub transit Koridor 2 dan 5, tepat di seberang Stasiun Pasar Senen."
    },
    tj_pramuka: {
      id: "tj_pramuka",
      name: "Halte TJ Pemuda Pramuka",
      area: "Utan Kayu, Jakarta Timur",
      type: "hub",
      lat: -6.1933,
      lng: 106.8749,
      tip: "Hub transit Koridor 4 (ke Dukuh Atas) dan Koridor 10 (ke Priok/Cawang)."
    },
    tj_pulogadung: {
      id: "tj_pulogadung",
      name: "Halte TJ Pulogadung",
      area: "Pulogadung, Jakarta Timur",
      type: "tj",
      lat: -6.1835,
      lng: 106.9091,
      tip: "Terminus Koridor 2 & Koridor 4 di Terminal Pulogadung."
    },
    tj_rawamangun: {
      id: "tj_rawamangun",
      name: "Halte TJ Velodrome / UNJ Rawamangun",
      area: "Rawamangun, Jakarta Timur",
      type: "tj",
      lat: -6.1924,
      lng: 106.8891,
      tip: "Dekat Kampus UNJ, Jakarta International Velodrome & Arion Mall."
    },
    tj_matraman: {
      id: "tj_matraman",
      name: "Halte TJ Matraman",
      area: "Matraman, Jakarta Timur",
      type: "hub",
      lat: -6.2007,
      lng: 106.8542,
      tip: "Persimpangan Koridor 4 (Pulogadung–Dukuh Atas) dan Koridor 5 (Ancol–Kp. Melayu)."
    },
    tj_manggarai: {
      id: "tj_manggarai",
      name: "Halte TJ Manggarai",
      area: "Manggarai, Jakarta Selatan",
      type: "hub",
      lat: -6.2091,
      lng: 106.8492,
      tip: "Terhubung langsung ke Terminal & Stasiun Manggarai."
    },
    tj_kp_melayu: {
      id: "tj_kp_melayu",
      name: "Halte TJ Kampung Melayu",
      area: "Jatinegara, Jakarta Timur",
      type: "hub",
      lat: -6.2244,
      lng: 106.8668,
      tip: "Hub utama Koridor 5, 7, dan 11 di Jakarta Timur."
    },
    tj_ancol: {
      id: "tj_ancol",
      name: "Halte TJ Ancol",
      area: "Ancol, Jakarta Utara",
      type: "tj",
      lat: -6.1269,
      lng: 106.8323,
      tip: "Akses pintu gerbang Taman Impian Jaya Ancol & Dufan."
    },
    tj_kemayoran_landas: {
      id: "tj_kemayoran_landas",
      name: "Halte TJ Jembatan Merah / Kemayoran",
      area: "Kemayoran, Jakarta Pusat",
      type: "tj",
      lat: -6.1490,
      lng: 106.8364,
      tip: "Koridor 5 arah Ancol–Senen."
    },
    tj_ragunan: {
      id: "tj_ragunan",
      name: "Halte TJ Ragunan",
      area: "Pasar Minggu, Jakarta Selatan",
      type: "tj",
      lat: -6.3061,
      lng: 106.8199,
      tip: "Terminus Koridor 6 dekat Taman Margasatwa Ragunan."
    },
    tj_pejaten: {
      id: "tj_pejaten",
      name: "Halte TJ Pejaten / Buncit",
      area: "Pasar Minggu, Jakarta Selatan",
      type: "tj",
      lat: -6.2762,
      lng: 106.8300,
      tip: "Koridor 6 sepanjang Jl. Warung Buncit; dekat Pejaten Village."
    },
    tj_mampang: {
      id: "tj_mampang",
      name: "Halte TJ Mampang Prapatan",
      area: "Mampang, Jakarta Selatan",
      type: "hub",
      lat: -6.2421,
      lng: 106.8257,
      tip: "JPO persimpangan Koridor 6 (Ragunan–Dukuh Atas), Koridor 9 (Simpang Kuningan), & Koridor 13 (Tendean)."
    },
    tj_rasuna_said: {
      id: "tj_rasuna_said",
      name: "Halte TJ Kuningan / Rasuna Said",
      area: "Kuningan, Jakarta Selatan",
      type: "tj",
      lat: -6.2242,
      lng: 106.8328,
      tip: "Akses utama ke Mega Kuningan, Kuningan City, Setiabudi & Epicentrum."
    },
    tj_cikoko: {
      id: "tj_cikoko",
      name: "Halte TJ Cikoko Stasiun Cawang",
      area: "Cawang, Jakarta Selatan",
      type: "hub",
      lat: -6.2432,
      lng: 106.8581,
      tip: "Terhubung langsung ke peron Stasiun KRL Cawang."
    },
    tj_pancoran: {
      id: "tj_pancoran",
      name: "Halte TJ Pancoran Barat / Tugu",
      area: "Pancoran, Jakarta Selatan",
      type: "tj",
      lat: -6.2424,
      lng: 106.8439,
      tip: "Koridor 9 sepanjang Jl. Gatot Subroto; akses cepat arah Tebet & Kalibata."
    },
    tj_cawang_uki: {
      id: "tj_cawang_uki",
      name: "Halte TJ Cawang Sentral (UKI)",
      area: "Cawang, Jakarta Timur",
      type: "hub",
      lat: -6.2504,
      lng: 106.8734,
      tip: "Hub besar Jakarta Timur: Koridor 7, 9, dan 10."
    },
    tj_kp_rambutan: {
      id: "tj_kp_rambutan",
      name: "Halte TJ Kampung Rambutan",
      area: "Ciracas, Jakarta Timur",
      type: "tj",
      lat: -6.3095,
      lng: 106.8824,
      tip: "Terminal bus AKAP & terminus Koridor 7."
    },
    tj_pinang_ranti: {
      id: "tj_pinang_ranti",
      name: "Halte TJ Pinang Ranti",
      area: "Makasar, Jakarta Timur",
      type: "tj",
      lat: -6.2912,
      lng: 106.8861,
      tip: "Terminus selatan Koridor 9 dekat Taman Mini & Asrama Haji."
    },
    tj_grogol_tj: {
      id: "tj_grogol_tj",
      name: "Halte TJ Grogol Reformasi",
      area: "Grogol, Jakarta Barat",
      type: "hub",
      lat: -6.1667,
      lng: 106.7897,
      tip: "Simpul besar Jakarta Barat untuk Koridor 3, 8, 9 & akses ke Central Park / Trisakti."
    },
    tj_slipi_kemanggisan: {
      id: "tj_slipi_kemanggisan",
      name: "Halte TJ Kemanggisan / Slipi",
      area: "Palmerah, Jakarta Barat",
      type: "tj",
      lat: -6.1912,
      lng: 106.7973,
      tip: "Koridor 9 di Jl. S. Parman; akses terdekat menuju BINUS Kemanggisan & Slipi."
    },
    tj_pluit: {
      id: "tj_pluit",
      name: "Halte TJ Pluit",
      area: "Penjaringan, Jakarta Utara",
      type: "tj",
      lat: -6.1157,
      lng: 106.7905,
      tip: "Terminus utara Koridor 9 dekat Emporium Pluit & akses feeder ke PIK."
    },
    tj_lebak_bulus: {
      id: "tj_lebak_bulus",
      name: "Halte TJ Lebak Bulus",
      area: "Cilandak, Jakarta Selatan",
      type: "tj",
      lat: -6.2894,
      lng: 106.7745,
      tip: "Terminus Koridor 8 & terhubung Stasiun MRT Lebak Bulus."
    },
    tj_pondok_indah: {
      id: "tj_pondok_indah",
      name: "Halte TJ Pondok Indah",
      area: "Kebayoran Lama, Jakarta Selatan",
      type: "tj",
      lat: -6.2654,
      lng: 106.7834,
      tip: "Akses langsung ke Pondok Indah Mall (PIM 1, 2, 3)."
    },
    tj_kebayoran_lama_tj: {
      id: "tj_kebayoran_lama_tj",
      name: "Halte TJ Pasar Kebayoran Lama",
      area: "Kebayoran Lama, Jakarta Selatan",
      type: "hub",
      lat: -6.2383,
      lng: 106.7819,
      tip: "Terhubung Skybridge ke Stasiun KRL Kebayoran & Halte Velbak Koridor 13."
    },
    tj_kalideres: {
      id: "tj_kalideres",
      name: "Halte TJ Kalideres",
      area: "Kalideres, Jakarta Barat",
      type: "tj",
      lat: -6.1544,
      lng: 106.7056,
      tip: "Terminus barat Koridor 3."
    },
    tj_rawa_buaya_tj: {
      id: "tj_rawa_buaya_tj",
      name: "Halte TJ Rawa Buaya",
      area: "Cengkareng, Jakarta Barat",
      type: "tj",
      lat: -6.1558,
      lng: 106.7254,
      tip: "Koridor 3 di Jl. Daan Mogot."
    },
    tj_tanjung_priok: {
      id: "tj_tanjung_priok",
      name: "Halte TJ Tanjung Priok",
      area: "Tanjung Priok, Jakarta Utara",
      type: "tj",
      lat: -6.1103,
      lng: 106.8819,
      tip: "Terminus utara Koridor 10 dekat Pelabuhan & Stasiun Tanjung Priok."
    },
    tj_sunter_kelapa: {
      id: "tj_sunter_kelapa",
      name: "Halte TJ Sunter Boulevard Barat",
      area: "Kelapa Gading, Jakarta Utara",
      type: "tj",
      lat: -6.1526,
      lng: 106.8902,
      tip: "Akses strategis menuju Mall of Indonesia (MOI) & Kelapa Gading."
    },
    tj_jatinegara_tj: {
      id: "tj_jatinegara_tj",
      name: "Halte TJ Stasiun Jatinegara",
      area: "Jatinegara, Jakarta Timur",
      type: "hub",
      lat: -6.2156,
      lng: 106.8693,
      tip: "Terhubung ke Stasiun KRL/KAI Jatinegara & Koridor 11."
    },
    tj_buaran_tj: {
      id: "tj_buaran_tj",
      name: "Halte TJ Buaran",
      area: "Duren Sawit, Jakarta Timur",
      type: "tj",
      lat: -6.2162,
      lng: 106.9231,
      tip: "Koridor 11 tepat di sebelah Stasiun KRL Buaran."
    },
    tj_pulo_gebang: {
      id: "tj_pulo_gebang",
      name: "Halte TJ Pulo Gebang",
      area: "Cakung, Jakarta Timur",
      type: "tj",
      lat: -6.2121,
      lng: 106.9527,
      tip: "Terminus timur Koridor 11 di Terminal Terpadu Pulo Gebang."
    },
    tj_ciledug: {
      id: "tj_ciledug",
      name: "Halte TJ Puri Beta 2 (Ciledug)",
      area: "Ciledug, Kota Tangerang",
      type: "tj",
      lat: -6.2292,
      lng: 106.7219,
      tip: "Terminus Koridor 13 jalur layang bebas macet menuju Tendean/CSW."
    },
    tj_tendean: {
      id: "tj_tendean",
      name: "Halte TJ Tendean",
      area: "Mampang, Jakarta Selatan",
      type: "tj",
      lat: -6.2403,
      lng: 106.8249,
      tip: "Ujung timur jalur layang Koridor 13, terhubung ke Mampang/Kuningan."
    }
  };

  // Transit Lines with realistic running times, headways (minutes), and operational hours
  const LINES = [
    {
      id: "KRL_BOGOR",
      name: "KRL Commuter Line Lin Bogor",
      shortName: "KRL Bogor",
      mode: "KRL",
      color: "#E11D48",
      headwayPeak: 6,
      headwayOffPeak: 12,
      firstDep: 4 * 60 + 15,
      lastDep: 23 * 60 + 40,
      fare: 4000,
      stops: [
        { nodeId: "st_kota", minutesToNext: 3 },
        { nodeId: "st_jayakarta", minutesToNext: 2 },
        { nodeId: "st_mangga_besar", minutesToNext: 3 },
        { nodeId: "st_sawah_besar", minutesToNext: 2 },
        { nodeId: "st_juanda", minutesToNext: 4 },
        { nodeId: "st_gondangdia", minutesToNext: 3 },
        { nodeId: "st_cikini", minutesToNext: 4 },
        { nodeId: "st_manggarai", minutesToNext: 4 },
        { nodeId: "st_tebet", minutesToNext: 3 },
        { nodeId: "st_cawang", minutesToNext: 3 },
        { nodeId: "st_duren_kalibata", minutesToNext: 3 },
        { nodeId: "st_pasar_minggu_baru", minutesToNext: 4 },
        { nodeId: "st_pasar_minggu", minutesToNext: 4 },
        { nodeId: "st_tanjung_barat", minutesToNext: 4 },
        { nodeId: "st_lenteng_agung", minutesToNext: 4 },
        { nodeId: "st_ui", minutesToNext: 3 },
        { nodeId: "st_pondok_cina", minutesToNext: 4 },
        { nodeId: "st_depok_baru", minutesToNext: 3 },
        { nodeId: "st_depok", minutesToNext: 6 },
        { nodeId: "st_citayam", minutesToNext: 14 },
        { nodeId: "st_bogor", minutesToNext: 0 }
      ]
    },
    {
      id: "KRL_CIKARANG_MANGGARAI",
      name: "KRL Lin Cikarang (via Manggarai – Sudirman)",
      shortName: "KRL Cikarang",
      mode: "KRL",
      color: "#0284C7",
      headwayPeak: 8,
      headwayOffPeak: 15,
      firstDep: 4 * 60 + 30,
      lastDep: 23 * 60 + 25,
      fare: 4000,
      stops: [
        { nodeId: "st_kampung_bandan", minutesToNext: 3 },
        { nodeId: "st_angke", minutesToNext: 3 },
        { nodeId: "st_duri", minutesToNext: 5 },
        { nodeId: "st_tanah_abang", minutesToNext: 3 },
        { nodeId: "st_karet", minutesToNext: 2 },
        { nodeId: "st_sudirman", minutesToNext: 5 },
        { nodeId: "st_manggarai", minutesToNext: 3 },
        { nodeId: "st_matraman", minutesToNext: 3 },
        { nodeId: "st_jatinegara", minutesToNext: 5 },
        { nodeId: "st_klender", minutesToNext: 4 },
        { nodeId: "st_buaran", minutesToNext: 4 },
        { nodeId: "st_cakung", minutesToNext: 4 },
        { nodeId: "st_kranji", minutesToNext: 4 },
        { nodeId: "st_bekasi", minutesToNext: 4 },
        { nodeId: "st_bekasi_timur", minutesToNext: 14 },
        { nodeId: "st_cikarang", minutesToNext: 0 }
      ]
    },
    {
      id: "KRL_CIKARANG_SENEN",
      name: "KRL Lin Cikarang (via Pasar Senen – Kampung Bandan)",
      shortName: "KRL Cikarang (Senen)",
      mode: "KRL",
      color: "#0369A1",
      headwayPeak: 12,
      headwayOffPeak: 22,
      firstDep: 5 * 60,
      lastDep: 22 * 60 + 50,
      fare: 4000,
      stops: [
        { nodeId: "st_kampung_bandan", minutesToNext: 4 },
        { nodeId: "st_rajawali", minutesToNext: 3 },
        { nodeId: "st_kemayoran", minutesToNext: 3 },
        { nodeId: "st_pasar_senen", minutesToNext: 4 },
        { nodeId: "st_kramat", minutesToNext: 3 },
        { nodeId: "st_pondok_jati", minutesToNext: 3 },
        { nodeId: "st_jatinegara", minutesToNext: 0 }
      ]
    },
    {
      id: "KRL_RANGKAS",
      name: "KRL Commuter Line Lin Rangkasbitung (Serpong)",
      shortName: "KRL Serpong",
      mode: "KRL",
      color: "#16A34A",
      headwayPeak: 10,
      headwayOffPeak: 18,
      firstDep: 4 * 60 + 45,
      lastDep: 23 * 60 + 15,
      fare: 4000,
      stops: [
        { nodeId: "st_tanah_abang", minutesToNext: 5 },
        { nodeId: "st_palmerah", minutesToNext: 5 },
        { nodeId: "st_kebayoran", minutesToNext: 6 },
        { nodeId: "st_pondok_ranji", minutesToNext: 4 },
        { nodeId: "st_jurangmangu", minutesToNext: 4 },
        { nodeId: "st_sudimara", minutesToNext: 6 },
        { nodeId: "st_rawa_buntu", minutesToNext: 4 },
        { nodeId: "st_serpong", minutesToNext: 0 }
      ]
    },
    {
      id: "KRL_TANGERANG",
      name: "KRL Commuter Line Lin Tangerang",
      shortName: "KRL Tangerang",
      mode: "KRL",
      color: "#9333EA",
      headwayPeak: 12,
      headwayOffPeak: 20,
      firstDep: 5 * 60,
      lastDep: 23 * 60 + 10,
      fare: 3000,
      stops: [
        { nodeId: "st_duri", minutesToNext: 4 },
        { nodeId: "st_grogol", minutesToNext: 3 },
        { nodeId: "st_pesing", minutesToNext: 6 },
        { nodeId: "st_rawa_buaya", minutesToNext: 4 },
        { nodeId: "st_kalideres", minutesToNext: 5 },
        { nodeId: "st_batu_ceper", minutesToNext: 6 },
        { nodeId: "st_tangerang", minutesToNext: 0 }
      ]
    },
    {
      id: "KAI_BANDARA",
      name: "KAI Bandara Soekarno-Hatta (ARS)",
      shortName: "KA Bandara",
      mode: "KAI",
      color: "#D97706",
      headwayPeak: 30,
      headwayOffPeak: 30,
      firstDep: 5 * 60,
      lastDep: 22 * 60 + 30,
      fare: 50000,
      stops: [
        { nodeId: "st_manggarai", minutesToNext: 7 },
        { nodeId: "st_bni_city", minutesToNext: 10 },
        { nodeId: "st_duri", minutesToNext: 15 },
        { nodeId: "st_batu_ceper", minutesToNext: 11 },
        { nodeId: "st_bandara_soetta", minutesToNext: 0 }
      ]
    },

    // --- TRANSJAKARTA BRT CORRIDORS ---
    {
      id: "TJ_1",
      name: "TransJakarta Koridor 1 (Blok M – Kota)",
      shortName: "TJ Koridor 1",
      mode: "TJ",
      color: "#1D4ED8",
      headwayPeak: 4,
      headwayOffPeak: 7,
      firstDep: 5 * 60,
      lastDep: 23 * 60 + 45,
      fare: 3500,
      stops: [
        { nodeId: "tj_blok_m", minutesToNext: 2 },
        { nodeId: "tj_csw", minutesToNext: 3 },
        { nodeId: "tj_bundaran_senayan", minutesToNext: 3 },
        { nodeId: "tj_gbk", minutesToNext: 2 },
        { nodeId: "tj_polda", minutesToNext: 3 },
        { nodeId: "tj_semanggi", minutesToNext: 3 },
        { nodeId: "tj_karet", minutesToNext: 3 },
        { nodeId: "tj_dukuh_atas", minutesToNext: 2 },
        { nodeId: "tj_tosari", minutesToNext: 2 },
        { nodeId: "tj_bundaran_hi", minutesToNext: 3 },
        { nodeId: "tj_mh_thamrin", minutesToNext: 4 },
        { nodeId: "tj_monas", minutesToNext: 4 },
        { nodeId: "tj_harmoni", minutesToNext: 6 },
        { nodeId: "tj_glodok", minutesToNext: 3 },
        { nodeId: "tj_kota", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_2",
      name: "TransJakarta Koridor 2 (Pulogadung – Monas)",
      shortName: "TJ Koridor 2",
      mode: "TJ",
      color: "#2563EB",
      headwayPeak: 7,
      headwayOffPeak: 12,
      firstDep: 5 * 60,
      lastDep: 23 * 60,
      fare: 3500,
      stops: [
        { nodeId: "tj_pulogadung", minutesToNext: 9 },
        { nodeId: "tj_pramuka", minutesToNext: 8 },
        { nodeId: "tj_senen", minutesToNext: 5 },
        { nodeId: "tj_gambir2", minutesToNext: 4 },
        { nodeId: "tj_monas", minutesToNext: 4 },
        { nodeId: "tj_harmoni", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_3",
      name: "TransJakarta Koridor 3 (Kalideres – Monas)",
      shortName: "TJ Koridor 3",
      mode: "TJ",
      color: "#0284C7",
      headwayPeak: 6,
      headwayOffPeak: 10,
      firstDep: 5 * 60,
      lastDep: 23 * 60,
      fare: 3500,
      stops: [
        { nodeId: "tj_kalideres", minutesToNext: 5 },
        { nodeId: "tj_rawa_buaya_tj", minutesToNext: 12 },
        { nodeId: "tj_grogol_tj", minutesToNext: 9 },
        { nodeId: "tj_harmoni", minutesToNext: 4 },
        { nodeId: "tj_monas", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_4",
      name: "TransJakarta Koridor 4 (Pulogadung – Dukuh Atas)",
      shortName: "TJ Koridor 4",
      mode: "TJ",
      color: "#1E40AF",
      headwayPeak: 7,
      headwayOffPeak: 12,
      firstDep: 5 * 60,
      lastDep: 23 * 60,
      fare: 3500,
      stops: [
        { nodeId: "tj_pulogadung", minutesToNext: 6 },
        { nodeId: "tj_rawamangun", minutesToNext: 5 },
        { nodeId: "tj_pramuka", minutesToNext: 5 },
        { nodeId: "tj_matraman", minutesToNext: 4 },
        { nodeId: "tj_manggarai", minutesToNext: 6 },
        { nodeId: "tj_dukuh_atas", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_5",
      name: "TransJakarta Koridor 5 (Ancol – Kampung Melayu)",
      shortName: "TJ Koridor 5",
      mode: "TJ",
      color: "#3B82F6",
      headwayPeak: 7,
      headwayOffPeak: 11,
      firstDep: 5 * 60,
      lastDep: 23 * 60,
      fare: 3500,
      stops: [
        { nodeId: "tj_ancol", minutesToNext: 6 },
        { nodeId: "tj_kemayoran_landas", minutesToNext: 7 },
        { nodeId: "tj_senen", minutesToNext: 7 },
        { nodeId: "tj_matraman", minutesToNext: 6 },
        { nodeId: "tj_kp_melayu", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_6",
      name: "TransJakarta Koridor 6 (Ragunan – Dukuh Atas)",
      shortName: "TJ Koridor 6",
      mode: "TJ",
      color: "#0EA5E9",
      headwayPeak: 5,
      headwayOffPeak: 9,
      firstDep: 5 * 60,
      lastDep: 23 * 60 + 15,
      fare: 3500,
      stops: [
        { nodeId: "tj_ragunan", minutesToNext: 8 },
        { nodeId: "tj_pejaten", minutesToNext: 9 },
        { nodeId: "tj_mampang", minutesToNext: 6 },
        { nodeId: "tj_rasuna_said", minutesToNext: 6 },
        { nodeId: "tj_dukuh_atas", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_7",
      name: "TransJakarta Koridor 7 (Kp. Rambutan – Kp. Melayu)",
      shortName: "TJ Koridor 7",
      mode: "TJ",
      color: "#2563EB",
      headwayPeak: 7,
      headwayOffPeak: 12,
      firstDep: 5 * 60,
      lastDep: 23 * 60,
      fare: 3500,
      stops: [
        { nodeId: "tj_kp_rambutan", minutesToNext: 12 },
        { nodeId: "tj_cawang_uki", minutesToNext: 8 },
        { nodeId: "tj_kp_melayu", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_8",
      name: "TransJakarta Koridor 8 (Lebak Bulus – Harmoni)",
      shortName: "TJ Koridor 8",
      mode: "TJ",
      color: "#1D4ED8",
      headwayPeak: 7,
      headwayOffPeak: 12,
      firstDep: 5 * 60,
      lastDep: 23 * 60,
      fare: 3500,
      stops: [
        { nodeId: "tj_lebak_bulus", minutesToNext: 6 },
        { nodeId: "tj_pondok_indah", minutesToNext: 7 },
        { nodeId: "tj_kebayoran_lama_tj", minutesToNext: 14 },
        { nodeId: "tj_grogol_tj", minutesToNext: 8 },
        { nodeId: "tj_harmoni", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_9",
      name: "TransJakarta Koridor 9 (Pinang Ranti – Pluit)",
      shortName: "TJ Koridor 9",
      mode: "TJ",
      color: "#0284C7",
      headwayPeak: 5,
      headwayOffPeak: 9,
      firstDep: 5 * 60,
      lastDep: 23 * 60 + 30,
      fare: 3500,
      stops: [
        { nodeId: "tj_pinang_ranti", minutesToNext: 9 },
        { nodeId: "tj_cawang_uki", minutesToNext: 5 },
        { nodeId: "tj_cikoko", minutesToNext: 4 },
        { nodeId: "tj_pancoran", minutesToNext: 5 },
        { nodeId: "tj_mampang", minutesToNext: 5 },
        { nodeId: "tj_semanggi", minutesToNext: 7 },
        { nodeId: "tj_slipi_kemanggisan", minutesToNext: 7 },
        { nodeId: "tj_grogol_tj", minutesToNext: 12 },
        { nodeId: "tj_pluit", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_10",
      name: "TransJakarta Koridor 10 (Tanjung Priok – Cawang UKI)",
      shortName: "TJ Koridor 10",
      mode: "TJ",
      color: "#0369A1",
      headwayPeak: 8,
      headwayOffPeak: 13,
      firstDep: 5 * 60,
      lastDep: 23 * 60,
      fare: 3500,
      stops: [
        { nodeId: "tj_tanjung_priok", minutesToNext: 9 },
        { nodeId: "tj_sunter_kelapa", minutesToNext: 11 },
        { nodeId: "tj_pramuka", minutesToNext: 12 },
        { nodeId: "tj_cawang_uki", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_11",
      name: "TransJakarta Koridor 11 (Pulo Gebang – Kp. Melayu)",
      shortName: "TJ Koridor 11",
      mode: "TJ",
      color: "#1E40AF",
      headwayPeak: 9,
      headwayOffPeak: 14,
      firstDep: 5 * 60,
      lastDep: 22 * 60 + 45,
      fare: 3500,
      stops: [
        { nodeId: "tj_pulo_gebang", minutesToNext: 7 },
        { nodeId: "tj_buaran_tj", minutesToNext: 11 },
        { nodeId: "tj_jatinegara_tj", minutesToNext: 4 },
        { nodeId: "tj_kp_melayu", minutesToNext: 0 }
      ]
    },
    {
      id: "TJ_13",
      name: "TransJakarta Koridor 13 (Ciledug / Puri Beta – Tendean)",
      shortName: "TJ Koridor 13",
      mode: "TJ",
      color: "#3B82F6",
      headwayPeak: 5,
      headwayOffPeak: 9,
      firstDep: 5 * 60,
      lastDep: 23 * 60 + 15,
      fare: 3500,
      stops: [
        { nodeId: "tj_ciledug", minutesToNext: 10 },
        { nodeId: "tj_kebayoran_lama_tj", minutesToNext: 7 },
        { nodeId: "tj_csw", minutesToNext: 6 },
        { nodeId: "tj_tendean", minutesToNext: 0 }
      ]
    }
  ];

  // Intermodal walking / skybridge transfer links
  const TRANSFERS = [
    {
      a: "st_sudirman",
      b: "tj_dukuh_atas",
      minutes: 4,
      guide: "Jalan kaki 300m via Terowongan Kendal & Jembatan Dukuh Atas"
    },
    {
      a: "st_sudirman",
      b: "st_bni_city",
      minutes: 5,
      guide: "Jalan kaki 350m di koridor Dukuh Atas menuju peron BNI City"
    },
    {
      a: "st_bni_city",
      b: "tj_dukuh_atas",
      minutes: 5,
      guide: "Jalan kaki melewati Terowongan Kendal ke Halte TJ Dukuh Atas"
    },
    {
      a: "st_manggarai",
      b: "tj_manggarai",
      minutes: 4,
      guide: "Keluar Pintu Barat Stasiun Manggarai menuju Halte TJ Manggarai"
    },
    {
      a: "st_cawang",
      b: "tj_cikoko",
      minutes: 3,
      guide: "Gunakan Skybridge terintegrasi langsung ke Halte TJ Cikoko"
    },
    {
      a: "st_kota",
      b: "tj_kota",
      minutes: 2,
      guide: "Keluar Pintu Selatan Stasiun Kota langsung ke Halte TJ Kota"
    },
    {
      a: "st_pasar_senen",
      b: "tj_senen",
      minutes: 4,
      guide: "Berjalan melewati plaza stasiun ke Halte TJ Senen Sentral"
    },
    {
      a: "st_grogol",
      b: "tj_grogol_tj",
      minutes: 6,
      guide: "Jalan kaki 450m sepanjang Jl. Dr. Susilo ke Halte TJ Grogol"
    },
    {
      a: "st_kebayoran",
      b: "tj_kebayoran_lama_tj",
      minutes: 3,
      guide: "Lewati Skybridge Kebayoran langsung ke Halte TJ & Koridor 13"
    },
    {
      a: "st_jatinegara",
      b: "tj_jatinegara_tj",
      minutes: 3,
      guide: "Keluar pintu utama stasiun menuju Halte TJ St. Jatinegara"
    },
    {
      a: "st_buaran",
      b: "tj_buaran_tj",
      minutes: 2,
      guide: "Turun tangga menuju Halte TJ Buaran di Jl. I Gusti Ngurah Rai"
    },
    {
      a: "st_kalideres",
      b: "tj_kalideres",
      minutes: 8,
      guide: "Jalan kaki / angkutan singkat menuju Terminal & Halte TJ Kalideres"
    },
    {
      a: "st_rawa_buaya",
      b: "tj_rawa_buaya_tj",
      minutes: 7,
      guide: "Jalan kaki ke Jl. Daan Mogot menuju Halte TJ Rawa Buaya"
    },
    {
      a: "st_juanda",
      b: "tj_monas",
      minutes: 8,
      guide: "Jalan kaki melewati Taman Lapangan Banteng / Istiqlal ke Monas"
    },
    {
      a: "st_gambir",
      b: "tj_gambir2",
      minutes: 4,
      guide: "Keluar pintu selatan Gambir menuju Halte TJ Gambir 2"
    },
    {
      a: "st_gambir",
      b: "tj_monas",
      minutes: 6,
      guide: "Menyeberang lapangan Monas arah barat ke Halte TJ Monas"
    },
    {
      a: "tj_tendean",
      b: "tj_mampang",
      minutes: 3,
      guide: "Jalan kaki melewati jembatan penghubung Tendean – Mampang"
    },
    {
      a: "tj_blok_m",
      b: "tj_csw",
      minutes: 5,
      guide: "Jalan kaki di trotoar Jl. Sisingamangaraja (500m)"
    },
    {
      a: "st_kampung_bandan",
      b: "tj_ancol",
      minutes: 7,
      guide: "Jalan kaki ke utara menyeberangi Jl. RE Martadinata ke Halte Ancol"
    },
    {
      a: "st_palmerah",
      b: "tj_slipi_kemanggisan",
      minutes: 10,
      guide: "Jalan kaki / JakLingko menyusuri Jl. Tentara Pelajar ke Slipi"
    },
    {
      a: "st_tanah_abang",
      b: "tj_mh_thamrin",
      minutes: 10,
      guide: "Naik Mikrotrans JAK08/09 atau jalan kaki ke arah Jl. Kebon Kacang"
    }
  ];

  // Popular Jabodetabek Landmarks / Origins / Destinations
  const PLACES = [
    { name: "Universitas Indonesia (UI Depok)", area: "Kampus • Depok", lat: -6.3627, lng: 106.8270, kind: "poi" },
    { name: "SCBD / Pacific Place", area: "Bisnis • Jakarta Selatan", lat: -6.2249, lng: 106.8098, kind: "poi" },
    { name: "Grand Indonesia / Bundaran HI", area: "Mal & Bisnis • Jakarta Pusat", lat: -6.1951, lng: 106.8206, kind: "poi" },
    { name: "Mega Kuningan", area: "Bisnis • Jakarta Selatan", lat: -6.2292, lng: 106.8266, kind: "poi" },
    { name: "Kota Kasablanka (Kokas)", area: "Mal • Tebet, Jakarta Selatan", lat: -6.2241, lng: 106.8424, kind: "poi" },
    { name: "Blok M Square", area: "Kuliner & Hub • Jakarta Selatan", lat: -6.2445, lng: 106.8006, kind: "poi" },
    { name: "Monas (Monumen Nasional)", area: "Landmark • Jakarta Pusat", lat: -6.1754, lng: 106.8272, kind: "poi" },
    { name: "BINUS Kemanggisan (Anggrek)", area: "Kampus • Jakarta Barat", lat: -6.2016, lng: 106.7820, kind: "poi" },
    { name: "Gelora Bung Karno (GBK) Senayan", area: "Olahraga • Jakarta Pusat", lat: -6.2186, lng: 106.8025, kind: "poi" },
    { name: "Senayan City / Plaza Senayan", area: "Mal • Jakarta Pusat", lat: -6.2275, lng: 106.7972, kind: "poi" },
    { name: "Bandara Soekarno-Hatta", area: "Bandara • Tangerang", lat: -6.1257, lng: 106.6558, kind: "poi" },
    { name: "Central Park / Neo Soho", area: "Mal • Grogol, Jakarta Barat", lat: -6.1774, lng: 106.7907, kind: "poi" },
    { name: "Universitas Trisakti / Untar", area: "Kampus • Grogol, Jakarta Barat", lat: -6.1683, lng: 106.7891, kind: "poi" },
    { name: "UNJ Kampus A Rawamangun", area: "Kampus • Jakarta Timur", lat: -6.1945, lng: 106.8789, kind: "poi" },
    { name: "Mall Kelapa Gading (MKG)", area: "Mal • Jakarta Utara", lat: -6.1574, lng: 106.9082, kind: "poi" },
    { name: "Kemang Village", area: "Hiburan • Jakarta Selatan", lat: -6.2602, lng: 106.8124, kind: "poi" },
    { name: "Pondok Indah Mall (PIM)", area: "Mal • Jakarta Selatan", lat: -6.2653, lng: 106.7844, kind: "poi" },
    { name: "Taman Impian Jaya Ancol", area: "Wisata • Jakarta Utara", lat: -6.1254, lng: 106.8336, kind: "poi" },
    { name: "Kota Tua Jakarta", area: "Wisata • Jakarta Barat", lat: -6.1352, lng: 106.8133, kind: "poi" },
    { name: "RSCM / FKUI Salemba", area: "Rumah Sakit & Kampus • Jakarta Pusat", lat: -6.1972, lng: 106.8469, kind: "poi" },
    { name: "Pasar Tanah Abang", area: "Belanja • Jakarta Pusat", lat: -6.1882, lng: 106.8141, kind: "poi" },
    { name: "Summarecon Mall Bekasi", area: "Mal • Bekasi", lat: -6.2261, lng: 107.0010, kind: "poi" },
    { name: "Bintaro Jaya Xchange (BXC)", area: "Mal • Tangerang Selatan", lat: -6.2862, lng: 106.7279, kind: "poi" },
    { name: "ICE BSD / AEON BSD (via Rawa Buntu)", area: "Pameran & Mal • BSD Tangsel", lat: -6.3017, lng: 106.6439, kind: "poi" },
    { name: "Kebun Raya Bogor", area: "Wisata • Kota Bogor", lat: -6.5976, lng: 106.7995, kind: "poi" },
    { name: "Taman Mini Indonesia Indah (TMII)", area: "Wisata • Jakarta Timur", lat: -6.3024, lng: 106.8952, kind: "poi" },
    { name: "PIK Avenue (via Pluit)", area: "Mal • Jakarta Utara", lat: -6.1095, lng: 106.7402, kind: "poi" },
    { name: "WTC Sudirman / Setiabudi", area: "Bisnis • Jakarta Selatan", lat: -6.2116, lng: 106.8214, kind: "poi" }
  ];

  return { NODES, LINES, TRANSFERS, PLACES };
})();
