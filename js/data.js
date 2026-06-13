const USE_CASES = [
  {
    id: 'myanak',
    name: 'MyAnak',
    badge: 'Prototaip 1',
    icon: '👨‍👩‍👧',
    tagline: 'Urusan Awal Kelahiran Anak',
    summary: 'Permohonan, semakan status, notifikasi MyKid, imunisasi dan rujukan bantuan dalam satu pengalaman.',
    description: 'MyAnak membantu ibu bapa mengurus urusan awal kelahiran anak — cari maklumat, memohon, semak status, menerima notifikasi dan mengambil tindakan susulan — tanpa mengubah kuasa keputusan agensi berwibawa.',
    strategicValue: [
      { title: 'Fokus', desc: 'Permohonan, semakan status, notifikasi MyKid, imunisasi dan rujukan bantuan dalam satu pengalaman.' },
      { title: 'Rujukan / Ekosistem', desc: 'KKM, JPN, PADU/LHDN/JKM dan agensi berkaitan.' },
      { title: 'Manfaat Rakyat', desc: 'Kurang isi berulang dan kurang kekeliruan saluran urusan kelahiran anak.' },
      { title: 'Mandat Agensi', desc: 'Keputusan rasmi, rekod sah dan operasi kekal di tangan agensi berwibawa.' }
    ],
    serviceFlow: [
      { step: 'Keperluan Rakyat', agency: 'Saluran Digital', desc: 'Akses maklumat dan permulaan urusan melalui platform digital' },
      { step: 'Profil & Identiti', agency: 'MyDigital ID', desc: 'Pengesahan identiti mengikut prinsip once-only' },
      { step: 'Data Rasmi Agensi', agency: 'KKM / JPN', desc: 'Integrasi data kelahiran, imunisasi dan pendaftaran rasmi' },
      { step: 'Analitik & Padanan', agency: 'PADU / LHDN', desc: 'Profil isi rumah, kelayakan bantuan dengan privasi terkawal' },
      { step: 'Notifikasi & Tindakan', agency: 'Platform', desc: 'Status MyKid, imunisasi dan peringatan tindakan susulan' },
      { step: 'Pelaporan Impak', agency: 'GovTech / Agensi', desc: 'Visibiliti jurang perkhidmatan dan impak pelaksanaan' }
    ],
    principles: [
      'Berpaksikan rakyat dan mudah difahami',
      'Data rasmi dan perkongsian terkawal',
      'Tidak mengambil alih mandat agensi',
      'Notifikasi dan tindakan proaktif',
      'Pelaksanaan berfasa dengan maklum balas berterusan'
    ],
    mobileFeatures: [
      { icon: '📋', label: 'Permohonan' },
      { icon: '🆔', label: 'Status MyKid' },
      { icon: '💉', label: 'Imunisasi' },
      { icon: '🤝', label: 'Rujukan Bantuan' }
    ],
    coreAgencies: [
      { name: 'KKM' },
      { name: 'JPN' },
      { name: 'PADU' },
      { name: 'LHDN' },
      { name: 'JKM' }
    ],
    supportAgencies: [
      { name: 'MyDigital ID' },
      { name: 'MyGOV Malaysia' },
      { name: 'PTPTN' },
      { name: 'Tabung Haji' },
      { name: 'Agensi berkaitan' }
    ],
    mainPrinciple: 'MyAnak memudahkan urusan awal kelahiran anak sebagai lapisan pengalaman digital. Keputusan rasmi, pemilikan data dan operasi kekal di bawah agensi berautoriti.',
    theme: { primary: '#e11d48', accent: '#f43f5e', light: '#fff1f2', border: '#fecdd3', dark: '#be123c' },
    infographic: 'assets/infographics/myanak.png'
  },
  {
    id: 'mymobility',
    name: 'MyMobility',
    badge: 'Prototaip 2',
    icon: '🚆',
    tagline: 'Perancangan Mobiliti Awam',
    summary: 'Laluan, jadual, status gangguan, anggaran tambang dan pilihan perjalanan lebih yakin.',
    description: 'MyMobility membantu rakyat merancang perjalanan awam dengan lebih yakin melalui integrasi data laluan, jadual, gangguan dan tambang — tanpa menggantikan peranan operator pengangkutan.',
    strategicValue: [
      { title: 'Fokus', desc: 'Laluan, jadual, status gangguan, anggaran tambang dan pilihan perjalanan lebih yakin.' },
      { title: 'Rujukan / Ekosistem', desc: 'Open data, Operator dan agensi mobiliti.' },
      { title: 'Manfaat Rakyat', desc: 'Kurang tunggu, kurang keliru dan keputusan perjalanan lebih tepat.' },
      { title: 'Mandat Agensi', desc: 'Operasi rasmi dan mandat pengendalian kekal di bawah operator dan pihak berwibawa.' }
    ],
    serviceFlow: [
      { step: 'Keperluan Rakyat', agency: 'Saluran Digital', desc: 'Carian destinasi dan perancangan perjalanan' },
      { step: 'Profil & Identiti', agency: 'MyDigital ID', desc: 'Akses peribadi dan keutamaan perjalanan' },
      { step: 'Data Rasmi Agensi', agency: 'Operator / Open Data', desc: 'Laluan, jadual dan status rasmi operator' },
      { step: 'Analitik & Padanan', agency: 'Platform', desc: 'Padanan laluan multimodal dengan privasi terjawab' },
      { step: 'Notifikasi & Tindakan', agency: 'Platform', desc: 'Amaran gangguan, anggaran tambang dan tindakan susulan' },
      { step: 'Pelaporan Impak', agency: 'GovTech / MOT', desc: 'Analitik agregat untuk perancangan mobiliti' }
    ],
    principles: [
      'Berpaksikan rakyat dan mudah difahami',
      'Data rasmi dan perkongsian terkawal',
      'Tidak mengambil alih mandat operator',
      'Notifikasi dan tindakan proaktif',
      'Pelaksanaan berfasa dengan maklum balas berterusan'
    ],
    mobileFeatures: [
      { icon: '🗺️', label: 'Rancang Perjalanan' },
      { icon: '🚌', label: 'Laluan & Jadual' },
      { icon: '⚠️', label: 'Status Gangguan' },
      { icon: '💰', label: 'Anggaran Tambang' }
    ],
    coreAgencies: [
      { name: 'Open Data' },
      { name: 'Operator Pengangkutan' },
      { name: 'MOT' },
      { name: 'APAD' },
      { name: 'Prasarana / KTMB / ERL' }
    ],
    supportAgencies: [
      { name: 'Agensi Mobiliti' },
      { name: 'PayNet / DuitNow' },
      { name: 'Platform Data Kerajaan' },
      { name: 'GovTech Malaysia' }
    ],
    mainPrinciple: 'MyMobility menyatukan maklumat mobiliti awam sebagai lapisan pengalaman digital. Operasi rasmi dan mandat pengendalian kekal di bawah operator dan agensi berautoriti.',
    theme: { primary: '#2563eb', accent: '#0891b2', light: '#eff6ff', border: '#bfdbfe', dark: '#1d4ed8' },
    infographic: 'assets/infographics/mymobility.png'
  },
  {
    id: 'mynotifikasi',
    name: 'MyNotifikasi',
    badge: 'Prototaip 3',
    icon: '🔔',
    tagline: 'Notifikasi Kerajaan Bersepadu',
    summary: 'Maklumat penting, peringatan, temu janji dan tindakan pengguna melalui saluran pilihan yang sesuai.',
    description: 'MyNotifikasi menyampaikan maklumat kerajaan yang penting, peringatan, temu janji dan tindakan susulan kepada rakyat melalui saluran digital yang sesuai — tanpa mengambil alih mandat agensi sumber.',
    strategicValue: [
      { title: 'Fokus', desc: 'Maklumat penting, peringatan, temu janji dan tindakan pengguna melalui saluran pilihan yang sesuai.' },
      { title: 'Rujukan / Ekosistem', desc: 'Agensi sumber, MyDigital ID/MyGov, SMS/E-mel/WhatsApp.' },
      { title: 'Manfaat Rakyat', desc: 'Status, rujukan dan maklumat penting lebih mudah difahami dan proaktif.' },
      { title: 'Mandat Agensi', desc: 'Data rasmi dan mandat agensi sumber kekal di tangan pihak berwibawa.' }
    ],
    serviceFlow: [
      { step: 'Keperluan Rakyat', agency: 'Saluran Digital', desc: 'Penerimaan maklumat proaktif mengikut keperluan pengguna' },
      { step: 'Profil & Identiti', agency: 'MyDigital ID', desc: 'Pengesahan identiti dan keutamaan saluran' },
      { step: 'Data Rasmi Agensi', agency: 'Agensi Sumber', desc: 'Maklumat rasmi daripada KKM, Imigresen, LHDNM dan lain-lain' },
      { step: 'Analitik & Padanan', agency: 'PADU / Platform', desc: 'Penargetan, privasi dan keselamatan penghantaran' },
      { step: 'Notifikasi & Tindakan', agency: 'Multi-saluran', desc: 'App, SMS, E-mel, WhatsApp dan tindakan susulan' },
      { step: 'Pelaporan Impak', agency: 'Analitik', desc: 'Respons, penghantaran dan impak komunikasi kerajaan' }
    ],
    principles: [
      'Berpaksikan rakyat dan mudah difahami',
      'Data rasmi dan perkongsian terkawal',
      'Tidak mengambil alih mandat agensi',
      'Notifikasi dan tindakan proaktif',
      'Pelaksanaan berfasa dengan maklum balas berterusan'
    ],
    mobileFeatures: [
      { icon: '🔴', label: 'Maklumat Penting' },
      { icon: '📅', label: 'Temu Janji' },
      { icon: '🔔', label: 'Peringatan' },
      { icon: '✅', label: 'Tindakan Susulan' }
    ],
    coreAgencies: [
      { name: 'Agensi Sumber' },
      { name: 'MyDigital ID' },
      { name: 'MyGov Malaysia' },
      { name: 'PADU' },
      { name: 'KKM' }
    ],
    supportAgencies: [
      { name: 'SMS / E-mel / WhatsApp' },
      { name: 'Imigresen Malaysia' },
      { name: 'LHDNM' },
      { name: 'PERKESO' },
      { name: 'JAPEN / PBT / GLC' }
    ],
    mainPrinciple: 'MyNotifikasi memudahkan penghantaran maklumat sebagai lapisan notifikasi bersepadu. Keputusan rasmi dan mandat agensi sumber kekal di tangan pihak berwibawa.',
    theme: { primary: '#7c3aed', accent: '#a78bfa', light: '#f5f3ff', border: '#ddd6fe', dark: '#6d28d9' },
    infographic: 'assets/infographics/mynotifikasi.png'
  },
  {
    id: 'mycommunity',
    name: 'MyCommunity',
    badge: 'Prototaip 4',
    icon: '🤝',
    tagline: 'Kolaborasi NGO, Komuniti & CSR',
    summary: 'Padanan bantuan, sukarelawan, program komuniti, pengumuman tempatan dan pelaporan impak sosial.',
    description: 'MyCommunity menghubungkan rakyat, NGO, sektor korporat dan kerajaan untuk padanan bantuan, sukarelawan, program komuniti dan pelaporan impak sosial — dalam ekosistem kolaboratif whole-of-society.',
    strategicValue: [
      { title: 'Fokus', desc: 'Padanan bantuan, sukarelawan, program komuniti, pengumuman tempatan dan pelaporan impak sosial.' },
      { title: 'Rujukan / Ekosistem', desc: 'ROS/JKM, NGO, GLC/CSR dan data berkaitan.' },
      { title: 'Manfaat Rakyat', desc: 'Akses lebih pantas kepada bantuan, program dan sukarelawan disahkan.' },
      { title: 'Mandat Agensi', desc: 'Keputusan bantuan rasmi dan mandat agensi kekal di tangan pihak berwibawa.' }
    ],
    serviceFlow: [
      { step: 'Keperluan Rakyat', agency: 'Saluran Digital', desc: 'Permohonan bantuan, sukarelawan dan carian program' },
      { step: 'Profil & Identiti', agency: 'MyGov / PADU', desc: 'Pengesahan identiti dan kelayakan organisasi' },
      { step: 'Data Rasmi Agensi', agency: 'ROS / JKM', desc: 'Pengesahan NGO, program dan data komuniti rasmi' },
      { step: 'Analitik & Padanan', agency: 'Platform', desc: 'Padanan bantuan, CSR dan sukarelawan dengan privasi terkawal' },
      { step: 'Notifikasi & Tindakan', agency: 'MyNotifikasi', desc: 'Pengumuman tempatan dan tindakan susulan komuniti' },
      { step: 'Pelaporan Impak', agency: 'ICU JPM', desc: 'Impak sosial, jurang bantuan dan laporan dasar' }
    ],
    principles: [
      'Berpaksikan rakyat dan mudah difahami',
      'Data rasmi dan perkongsian terkawal',
      'Tidak mengambil alih mandat agensi',
      'Notifikasi dan tindakan proaktif',
      'Pelaksanaan berfasa dengan maklum balas berterusan'
    ],
    mobileFeatures: [
      { icon: '📝', label: 'Permohonan Bantuan' },
      { icon: '🙋', label: 'Sukarelawan' },
      { icon: '📣', label: 'Pengumuman Tempatan' },
      { icon: '📊', label: 'Impak Sosial' }
    ],
    coreAgencies: [
      { name: 'ROS' },
      { name: 'JKM' },
      { name: 'NGO' },
      { name: 'GLC / CSR' },
      { name: 'PADU' }
    ],
    supportAgencies: [
      { name: 'Data Berkaitan' },
      { name: 'MyGov / MyDigital ID' },
      { name: 'MyNotifikasi' },
      { name: 'ICU JPM' },
      { name: 'data.gov.my' }
    ],
    mainPrinciple: 'MyCommunity memudahkan kolaborasi whole-of-society sebagai lapisan integrasi komuniti. Keputusan bantuan rasmi dan mandat agensi kekal di tangan pihak berwibawa.',
    theme: { primary: '#059669', accent: '#10b981', light: '#ecfdf5', border: '#a7f3d0', dark: '#047857' },
    infographic: 'assets/infographics/mycommunity.png'
  },
  {
    id: 'smartagro',
    name: 'Smart Agro',
    badge: 'Prototaip 5',
    icon: '🌾',
    tagline: 'Pertanian, Cuaca & Harga Pasaran',
    summary: 'Profil petani, data lapangan, risiko cuaca, harga pasaran dan cadangan untuk keputusan lebih tepat.',
    description: 'Smart Agro membantu petani merancang tanaman, memantau risiko cuaca, menyemak harga pasaran dan menerima cadangan tindakan — sambil membantu kerajaan memantau sektor pertanian dan keselamatan makanan.',
    strategicValue: [
      { title: 'Fokus', desc: 'Profil petani, data lapangan, risiko cuaca, harga pasaran dan cadangan untuk keputusan lebih tepat.' },
      { title: 'Rujukan / Ekosistem', desc: 'Agensi teknikal, data lapangan dan pasaran.' },
      { title: 'Manfaat Rakyat', desc: 'Petani dapat maklumat cuaca, harga pasaran dan cadangan tindakan berpandukan data.' },
      { title: 'Mandat Agensi', desc: 'Data rasmi dan mandat agensi teknikal kekal di tangan sumber berwibawa.' }
    ],
    serviceFlow: [
      { step: 'Keperluan Rakyat', agency: 'Saluran Digital', desc: 'Akses maklumat pertanian, cuaca dan pasaran' },
      { step: 'Profil & Identiti', agency: 'MyDigital ID', desc: 'Profil petani dan pengesahan identiti' },
      { step: 'Data Rasmi Agensi', agency: 'Agensi Teknikal', desc: 'Data cuaca, tanaman, pasaran dan lapangan rasmi' },
      { step: 'Analitik & Padanan', agency: 'Platform', desc: 'Risiko, kesesuaian tanaman dan padanan intervensi' },
      { step: 'Notifikasi & Tindakan', agency: 'Agensi / Platform', desc: 'Amaran cuaca, harga pasaran dan cadangan tindakan' },
      { step: 'Pelaporan Impak', agency: 'GovTech / KPKM', desc: 'Pemantauan sektor, impak dan intervensi bersasar' }
    ],
    principles: [
      'Berpaksikan rakyat dan mudah difahami',
      'Data rasmi dan perkongsian terkawal',
      'Tidak mengambil alih mandat agensi',
      'Notifikasi dan tindakan proaktif',
      'Pelaksanaan berfasa dengan maklum balas berterusan'
    ],
    mobileFeatures: [
      { icon: '👨‍🌾', label: 'Profil Petani' },
      { icon: '🌤️', label: 'Risiko Cuaca' },
      { icon: '💹', label: 'Harga Pasaran' },
      { icon: '💡', label: 'Cadangan Tindakan' }
    ],
    coreAgencies: [
      { name: 'Agensi Teknikal' },
      { name: 'Jabatan Pertanian' },
      { name: 'METMalaysia' },
      { name: 'FAMA' },
      { name: 'MARDI' }
    ],
    supportAgencies: [
      { name: 'Data Lapangan' },
      { name: 'Pasaran' },
      { name: 'data.gov.my' },
      { name: 'PADU' },
      { name: 'Rakan IoT / Teknologi' }
    ],
    mainPrinciple: 'Smart Agro menyediakan lapisan analitik dan cadangan pertanian. Data rasmi, pemilikan data dan operasi kekal di bawah agensi teknikal berautoriti.',
    theme: { primary: '#65a30d', accent: '#84cc16', light: '#f7fee7', border: '#d9f99d', dark: '#4d7c0f' },
    infographic: 'assets/infographics/smartagro.png'
  }
];
