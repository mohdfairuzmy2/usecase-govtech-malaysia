const USE_CASES = [
  {
    id: 'myanak',
    name: 'MyAnak',
    badge: 'Use Case 1',
    icon: '👨‍👩‍👧',
    tagline: 'Pengalaman Digital Bersepadu Untuk Urusan Awal Kelahiran Anak',
    summary: 'Platform digital yang memudahkan ibu bapa mengurus urusan berkaitan kelahiran anak — akses, permohonan, semakan status dan notifikasi — tanpa menggantikan mandat agensi rasmi.',
    description: 'MyAnak berfungsi sebagai fasilitator digital untuk ibu bapa dalam mengurus urusan awal kelahiran anak. Platform ini menyediakan akses bersepadu, kemudahan permohonan, semakan status dan notifikasi proaktif merentasi agensi berkaitan.',
    strategicValue: [
      { title: 'Rakyat', desc: 'Kurang isi data berulang dan urusan lebih mudah' },
      { title: 'Kerajaan', desc: 'Penyelarasan proses dan status merentasi agensi' },
      { title: 'Agensi', desc: 'Rujukan kepada sumber rasmi dan berwibawa' },
      { title: 'Perkhidmatan', desc: 'Paparan maklumat dan notifikasi yang tepat pada masanya' }
    ],
    serviceFlow: [
      { step: 'Pengesahan Kelahiran', agency: 'KKM', desc: 'Pengesahan kelahiran melalui sistem kesihatan' },
      { step: 'Akses & Identiti Digital', agency: 'MyDigital ID', desc: 'Pengesahan identiti dan akses selamat' },
      { step: 'Pendaftaran Kelahiran', agency: 'JPN', desc: 'Permohonan dan pendaftaran kelahiran' },
      { step: 'Profil Isi Rumah', agency: 'PADU / LHDN', desc: 'Kemaskini profil isi rumah dan cukai' },
      { step: 'Maklumat Imunisasi', agency: 'KKM', desc: 'Rekod dan jadual imunisasi anak' },
      { step: 'Perancangan Anak', agency: 'PTPTN / TH', desc: 'Panduan perancangan pendidikan dan simpanan' }
    ],
    principles: [
      'Berpaksikan rakyat',
      'Prinsip once-only',
      'Menghormati mandat agensi',
      'Perkongsian data secara terkawal',
      'Pelaksanaan berfasa'
    ],
    mobileFeatures: [
      { icon: '📋', label: 'Pendaftaran Kelahiran' },
      { icon: '🆔', label: 'Status MyKid' },
      { icon: '🤝', label: 'Bantuan' },
      { icon: '💉', label: 'Imunisasi' }
    ],
    coreAgencies: [
      { icon: '🏛️', name: 'Kementerian Digital / GovTech Malaysia' },
      { icon: '🪪', name: 'JPN' },
      { icon: '❤️', name: 'KKM' },
      { icon: '📱', name: 'Platform Digital Kerajaan / MyGOV Malaysia' },
      { icon: '🔐', name: 'MyDigital ID' },
      { icon: '👥', name: 'PADU (Kementerian Ekonomi)' }
    ],
    supportAgencies: [
      { icon: '📄', name: 'LHDN' },
      { icon: '👨‍👩‍👧', name: 'JKM / Agensi Negeri' },
      { icon: '🎓', name: 'PTPTN' },
      { icon: '🕌', name: 'TH (Tabung Haji)' },
      { icon: '🏦', name: 'KWSP' }
    ],
    mainPrinciple: 'MyAnak memudahkan proses urusan kelahiran anak. Keputusan rasmi, rekod sah dan mandat operasi kekal di tangan agensi berwibawa masing-masing.',
    theme: { primary: '#e11d48', accent: '#f43f5e', light: '#fff1f2', border: '#fecdd3', dark: '#be123c' },
    infographic: 'assets/infographics/myanak.png'
  },
  {
    id: 'mymobility',
    name: 'MyMobility',
    badge: 'Use Case 2',
    icon: '🚆',
    tagline: 'Platform Integrasi Mobiliti Awam Berpaksikan Rakyat',
    summary: 'Platform digital yang membantu rakyat merancang perjalanan, menyemak laluan, memantau status dan menerima amaran — dengan integrasi data sedia ada tanpa menggantikan peranan operator.',
    description: 'MyMobility adalah platform integrasi mobiliti awam yang membantu rakyat merancang perjalanan dengan lebih yakin. Platform ini menyatukan data laluan, jadual, status dan tambang daripada pelbagai operator pengangkutan awam.',
    strategicValue: [
      { title: 'Rakyat', desc: 'Kurang tunggu dan kurang keliru semasa perjalanan' },
      { title: 'Kerajaan', desc: 'Penyelarasan maklumat dan data mobiliti' },
      { title: 'Agensi', desc: 'Rujukan kepada sumber rasmi operator' },
      { title: 'Perkhidmatan', desc: 'Status, tambang dan notifikasi dalam satu platform' }
    ],
    serviceFlow: [
      { step: 'Carian Perjalanan', agency: 'Pengguna', desc: 'Carian destinasi dan titik permulaan' },
      { step: 'Data Laluan & Jadual', agency: 'Operator', desc: 'Data terbuka daripada operator pengangkutan' },
      { step: 'Laluan Multimod', agency: 'Platform', desc: 'Pilihan laluan bas, rel dan LRT' },
      { step: 'Status & Amaran', agency: 'Operator', desc: 'Status rasmi dan amaran gangguan' },
      { step: 'Tambang & Bayaran', agency: 'e-Wallet / QR', desc: 'Anggaran tambang dan bayaran digital' },
      { step: 'Analitik Agregat', agency: 'GovTech / Agensi', desc: 'Data analitik untuk perancangan' }
    ],
    principles: [
      'Berpaksikan rakyat',
      'Berpandukan data',
      'Menghormati peranan operator',
      'Perkongsian data secara terkawal',
      'Pelaksanaan berfasa'
    ],
    mobileFeatures: [
      { icon: '🗺️', label: 'Rancang Perjalanan' },
      { icon: '🚌', label: 'Peta Bas Masa Nyata' },
      { icon: '🚃', label: 'Status Rel' },
      { icon: '⚠️', label: 'Amaran Gangguan' },
      { icon: '💰', label: 'Kalkulator Tambang' },
      { icon: '📲', label: 'Bayaran Digital' }
    ],
    coreAgencies: [
      { icon: '🏛️', name: 'Kementerian Digital / GovTech Malaysia' },
      { icon: '🚗', name: 'MOT' },
      { icon: '❤️', name: 'APAD' },
      { icon: '☁️', name: 'Platform Data Kerajaan' },
      { icon: '🚇', name: 'Prasarana / Rapid KL' },
      { icon: '🚂', name: 'KTMB' },
      { icon: '🚄', name: 'ERL' }
    ],
    supportAgencies: [
      { icon: '👥', name: 'PADU' },
      { icon: '📱', name: 'PayNet / DuitNow QR' },
      { icon: '💳', name: 'Bank / e-Wallet Komersial' },
      { icon: '🏦', name: 'Platform Pembayaran / Dompet Digital Rasmi Kerajaan' }
    ],
    mainPrinciple: 'MyMobility menyatukan maklumat mobiliti awam. Operasi rasmi dan mandat pengendalian kekal di bawah pihak berkuasa dan operator masing-masing.',
    theme: { primary: '#2563eb', accent: '#0891b2', light: '#eff6ff', border: '#bfdbfe', dark: '#1d4ed8' },
    infographic: 'assets/infographics/mymobility.png'
  },
  {
    id: 'mynotifikasi',
    name: 'MyNotifikasi',
    badge: 'Use Case 3',
    icon: '🔔',
    tagline: 'Maklumat Tepat, Notifikasi Proaktif, Lebih Mudah untuk Rakyat',
    summary: 'Sistem notifikasi bersepadu kerajaan yang menyampaikan maklumat proaktif dan tepat pada masanya merentasi pelbagai saluran — mengurangkan silo komunikasi antara agensi.',
    description: 'MyNotifikasi menyediakan platform notifikasi bersepadu kerajaan untuk menyampaikan maklumat proaktif, tepat pada masanya dan peribadi kepada rakyat melalui pelbagai saluran digital.',
    strategicValue: [
      { title: 'Rakyat', desc: 'Maklumat tepat pada masanya dan mudah diakses' },
      { title: 'Kerajaan', desc: 'Penyelarasan dan analitik komunikasi' },
      { title: 'Agensi', desc: 'Integrasi merentasi agensi' },
      { title: 'Perkhidmatan', desc: 'Pelbagai saluran dan pengalaman lancar' }
    ],
    serviceFlow: [
      { step: 'Sumber Data', agency: 'Agensi', desc: 'Data daripada Imigresen, KKM, LHDNM dll.' },
      { step: 'Pengesahan Identiti', agency: 'MyDigital ID', desc: 'Pengesahan identiti pengguna' },
      { step: 'Profil & Sasaran', agency: 'PADU', desc: 'Profil pengguna dan penargetan' },
      { step: 'Pencetus & Jadual', agency: 'Platform', desc: 'Temu janji, amaran dan pencetus automatik' },
      { step: 'Penghantaran', agency: 'Multi-saluran', desc: 'App, SMS, E-mel, WhatsApp' },
      { step: 'Tindakan & Pemantauan', agency: 'Analitik', desc: 'Respons pengguna dan analitik' }
    ],
    principles: [
      'Berpaksikan rakyat',
      'Proaktif dan peribadi',
      'Selamat dan terjamin',
      'Berpandukan data',
      'Pelaksanaan berfasa'
    ],
    mobileFeatures: [
      { icon: '🔴', label: 'Penting' },
      { icon: '📅', label: 'Temu Janji & Giliran' },
      { icon: '🤖', label: 'Pembantu Pintar' },
      { icon: '📢', label: 'Maklumat Program' },
      { icon: '🎁', label: 'Promosi & Info' }
    ],
    coreAgencies: [
      { icon: '🏛️', name: 'Kementerian Digital / GovTech Malaysia' },
      { icon: '📱', name: 'MyGov / MyDigital ID' },
      { icon: '👥', name: 'PADU' },
      { icon: '🌐', name: 'Imigresen Malaysia' },
      { icon: '❤️', name: 'KKM' }
    ],
    supportAgencies: [
      { icon: '📄', name: 'LHDNM' },
      { icon: '🛡️', name: 'PERKESO' },
      { icon: '📖', name: 'JAPEN' },
      { icon: '🏙️', name: 'PBT / GLC' },
      { icon: '💳', name: 'Sistem ePembayaran Kerajaan' }
    ],
    mainPrinciple: 'MyNotifikasi memudahkan penghantaran maklumat. Data rasmi dan mandat agensi kekal di tangan sumber berwibawa masing-masing.',
    theme: { primary: '#7c3aed', accent: '#a78bfa', light: '#f5f3ff', border: '#ddd6fe', dark: '#6d28d9' },
    infographic: 'assets/infographics/mynotifikasi.png'
  },
  {
    id: 'mycommunity',
    name: 'MyCommunity',
    badge: 'Use Case 4',
    icon: '🤝',
    tagline: 'Platform Kolaborasi NGO, Komuniti dan CSR Rakyat',
    summary: 'Ekosistem digital bersepadu yang menghubungkan rakyat, NGO, sektor korporat dan kerajaan — untuk bantuan, sukarelawan, program dan laporan impak sosial.',
    description: 'MyCommunity adalah platform kolaborasi digital yang menghubungkan NGO, komuniti, sektor korporat dan kerajaan dalam satu ekosistem untuk bantuan, sukarelawan, program dan laporan impak sosial.',
    strategicValue: [
      { title: 'Rakyat', desc: 'Akses lebih pantas kepada bantuan dan program' },
      { title: 'Kerajaan', desc: 'Pemetaan keperluan komuniti dan jurang bantuan' },
      { title: 'NGO / CSR', desc: 'Kolaborasi dan pelaporan impak' },
      { title: 'Perkhidmatan', desc: 'Pengalaman digital lancar untuk carian dan notifikasi' }
    ],
    serviceFlow: [
      { step: 'Pengesahan Organisasi', agency: 'ROS / JKM', desc: 'Pengesahan NGO dan organisasi komuniti' },
      { step: 'Identiti & Kelayakan', agency: 'MyGov / PADU', desc: 'Pengesahan identiti dan kelayakan' },
      { step: 'Permohonan Bantuan', agency: 'Rakyat / NGO', desc: 'Permohonan bantuan dan program' },
      { step: 'Padanan Sukarelawan', agency: 'NGO / GLC', desc: 'Padanan sukarelawan dan CSR' },
      { step: 'Pengumuman Tempatan', agency: 'MyNotifikasi', desc: 'Notifikasi dan pengumuman komuniti' },
      { step: 'Laporan Impak Sosial', agency: 'ICU JPM', desc: 'Pelaporan impak dan data terbuka' }
    ],
    principles: [
      'Berpaksikan rakyat',
      'Whole-of-society',
      'Boleh dipercayai dan telus',
      'Perkongsian data terkawal',
      'Pelaksanaan berfasa'
    ],
    mobileFeatures: [
      { icon: '📝', label: 'Permohonan Bantuan' },
      { icon: '🙋', label: 'Sukarelawan' },
      { icon: '🔍', label: 'Cari NGO & Program' },
      { icon: '📚', label: 'Kelas & Latihan' },
      { icon: '📣', label: 'Info Komuniti' },
      { icon: '💝', label: 'Sumbangan & CSR' }
    ],
    coreAgencies: [
      { icon: '🏛️', name: 'Kementerian Digital / GovTech Malaysia' },
      { icon: '📱', name: 'MyGov / MyDigital ID' },
      { icon: '👥', name: 'PADU' },
      { icon: '📋', name: 'ROS' },
      { icon: '🤲', name: 'JKM' },
      { icon: '🔔', name: 'MyNotifikasi' }
    ],
    supportAgencies: [
      { icon: '❤️', name: 'NGO / Komuniti' },
      { icon: '🏢', name: 'GLC / Sektor Korporat' },
      { icon: '🔺', name: 'APM' },
      { icon: '🏛️', name: 'ICU JPM' },
      { icon: '🌐', name: 'data.gov.my' },
      { icon: '📍', name: 'JAPEN / Rakan Peta' }
    ],
    mainPrinciple: 'MyCommunity memudahkan kolaborasi whole-of-society. Keputusan bantuan rasmi dan mandat agensi kekal di tangan pihak berwibawa.',
    theme: { primary: '#059669', accent: '#10b981', light: '#ecfdf5', border: '#a7f3d0', dark: '#047857' },
    infographic: 'assets/infographics/mycommunity.png'
  },
  {
    id: 'smartagro',
    name: 'Smart Agro',
    badge: 'Use Case 5',
    icon: '🌾',
    tagline: 'Platform Pintar Pertanian, Cuaca dan Harga Pasaran',
    summary: 'Platform digital bersepadu untuk petani merancang tanaman, memantau cuaca/risiko, menyemak harga pasaran dan menerima cadangan tindakan — sambil membantu kerajaan memantau sektor.',
    description: 'Smart Agro adalah platform pintar pertanian yang membantu petani merancang tanaman, memantau cuaca dan risiko, menyemak harga pasaran serta menerima cadangan tindakan. Platform ini juga membantu kerajaan memantau sektor pertanian dan keselamatan makanan.',
    strategicValue: [
      { title: 'Petani', desc: 'Keputusan ladang yang lebih tepat' },
      { title: 'Kerajaan', desc: 'Pemantauan sektor dan intervensi bersasar' },
      { title: 'Agensi Teknikal', desc: 'Rujukan data, amaran dan nasihat teknikal' },
      { title: 'Pasaran', desc: 'Harga, permintaan dan penawaran lebih telus' }
    ],
    serviceFlow: [
      { step: 'Profil Petani', agency: 'MyDigital ID', desc: 'Profil asas dan pengesahan identiti' },
      { step: 'Plot & Tanaman', agency: 'Petani', desc: 'Lokasi ladang dan jenis tanaman' },
      { step: 'Data Lapangan', agency: 'Sensor / Cuaca', desc: 'Tanah, cuaca dan data sensor IoT' },
      { step: 'Analitik Pintar', agency: 'Platform', desc: 'Risiko, kesesuaian dan ramalan' },
      { step: 'Cadangan & Notifikasi', agency: 'Agensi', desc: 'Tindakan, amaran dan harga pasaran' },
      { step: 'Dashboard Agensi', agency: 'GovTech', desc: 'Pemantauan dan intervensi' }
    ],
    principles: [
      'Berpaksikan petani',
      'Berpandukan data',
      'Menghormati mandat agensi',
      'Amaran awal dan tindakan proaktif',
      'Perkongsian data terkawal',
      'Pelaksanaan berfasa'
    ],
    mobileFeatures: [
      { icon: '📅', label: 'Kalendar Tanaman' },
      { icon: '🌤️', label: 'Cuaca & Risiko' },
      { icon: '💹', label: 'Harga Pasaran' },
      { icon: '🐛', label: 'Perosak & Penyakit' },
      { icon: '🤝', label: 'Bantuan' },
      { icon: '📊', label: 'Dashboard' }
    ],
    coreAgencies: [
      { icon: '🏛️', name: 'KPKM / GovTech Malaysia' },
      { icon: '🌱', name: 'Jabatan Pertanian' },
      { icon: '☀️', name: 'METMalaysia' },
      { icon: '🏪', name: 'FAMA' },
      { icon: '🔬', name: 'MARDI' },
      { icon: '🔐', name: 'MyDigital ID' }
    ],
    supportAgencies: [
      { icon: '🌐', name: 'data.gov.my' },
      { icon: '👥', name: 'PADU / Kementerian Ekonomi' },
      { icon: '🤝', name: 'Agensi Bantuan Berkaitan' },
      { icon: '📡', name: 'Penyedia IoT / Sensor Tanah' },
      { icon: '📍', name: 'Agensi Negeri / Daerah' },
      { icon: '⚙️', name: 'Rakan Teknologi' }
    ],
    mainPrinciple: 'Smart Agro menyediakan akses maklumat dan cadangan. Data rasmi dan mandat agensi teknikal kekal di tangan sumber berwibawa masing-masing.',
    theme: { primary: '#65a30d', accent: '#84cc16', light: '#f7fee7', border: '#d9f99d', dark: '#4d7c0f' },
    infographic: 'assets/infographics/smartagro.png'
  }
];
