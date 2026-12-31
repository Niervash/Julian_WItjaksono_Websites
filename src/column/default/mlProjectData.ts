import type { Project } from "./projectData";

const emptyContributions = () => ({
  responsibilities: [],
  featuresImplemented: [],
  technicalDecisions: [],
  teamCollaboration: "",
});

export const mlProjects: Project[] = [
  {
    id: 11,
    title: "Customer Churn Prediction",
    slug: "customer-churn-prediction",
    category: ["Machine Learning", "Data Science"],
    tags: ["Classification", "Predictive Analytics", "Streamlit"],
    description:
      "Pipeline klasifikasi churn pelanggan telekomunikasi, dari eksplorasi data hingga dashboard skor risiko.",
    overview:
      "Proyek machine learning untuk mengeksplorasi risiko pelanggan berhenti berlangganan. Pipeline membandingkan Logistic Regression, Decision Tree, dan Random Forest, lalu menyediakan dashboard Streamlit untuk prediksi dari CSV.",
    objective:
      "Membantu mengeksplorasi prioritas tindak lanjut retensi berdasarkan skor risiko churn.",
    projectType: "Machine learning terapan dan predictive analytics",
    users: "Analis data dan tim retensi pelanggan.",
    problem:
      "Tim retensi memerlukan cara untuk mengenali pelanggan yang berpotensi berhenti berlangganan agar tindak lanjut dapat diprioritaskan.",
    solution:
      "Model klasifikasi memproses fitur pelanggan dan menghasilkan skor churn. Dashboard menampilkan kategori risiko, distribusi skor, dan hasil yang dapat diunduh.",
    role: "",
    contributions: emptyContributions(),
    technologies: [
      { name: "Python", purpose: "Bahasa untuk pipeline dan dashboard." },
      { name: "Pandas", purpose: "Membaca dan mengolah data pelanggan." },
      { name: "Scikit-learn", purpose: "Preprocessing, pelatihan kandidat, dan evaluasi." },
      { name: "Streamlit", purpose: "Antarmuka prediksi CSV dan visualisasi skor." },
      { name: "Joblib", purpose: "Menyimpan dan memuat pipeline model." },
    ],
    features: [
      { title: "Eksplorasi dan cleaning", description: "Notebook memeriksa distribusi, tipe data, target, dan nilai kosong." },
      { title: "Perbandingan model", description: "Logistic Regression, Decision Tree, dan Random Forest dibandingkan pada validation set." },
      { title: "Dashboard prediksi", description: "Unggah CSV untuk melihat skor, kategori risiko, distribusi, dan unduhan hasil." },
    ],
    businessWorkflow: [
      { title: "Siapkan data", description: "Analis menyiapkan CSV fitur pelanggan sesuai format." },
      { title: "Hitung skor", description: "Pipeline memproses fitur dan model menghasilkan probabilitas churn." },
      { title: "Tinjau risiko", description: "Dashboard mengelompokkan risiko berdasarkan ambang yang dikonfigurasi." },
      { title: "Ekspor", description: "Hasil dapat diunduh untuk ditinjau tim retensi." },
    ],
    technicalWorkflow: [
      { title: "EDA dan validasi", description: "Periksa dataset Telco dan pisahkan target Churn dari fitur." },
      { title: "Pembagian data", description: "Konfigurasi menggunakan pembagian stratified sekitar 60% train, 20% validation, dan 20% test." },
      { title: "Preprocessing", description: "Pipeline melakukan imputasi, scaling numerik, dan one-hot encoding kategorikal setelah pembagian data." },
      { title: "Pelatihan dan seleksi", description: "Bandingkan tiga kandidat berdasarkan average precision pada validation set, lalu latih ulang model terpilih." },
      { title: "Evaluasi dan inferensi", description: "Evaluasi pada test set, simpan model, dan gunakan dashboard untuk menghasilkan skor CSV." },
    ],
    challenges: [
      {
        challenge: "Nilai kosong dan fitur dengan tipe berbeda dapat mengganggu pelatihan.",
        solution: "Pipeline memisahkan transformasi numerik dan kategorikal, termasuk imputasi.",
        reason: "Transformasi dipelajari dari data pelatihan agar informasi test tidak masuk ke proses fitting.",
      },
    ],
    results: [
      {
        value: "0,834",
        label: "ROC-AUC yang dilaporkan",
        description: "README melaporkan ROC-AUC 0,834 pada test set untuk konfigurasi seed 616 dengan Logistic Regression terpilih. Hasil belum direproduksi dalam peninjauan portofolio.",
      },
      {
        value: "0,602",
        label: "F1-score yang dilaporkan",
        description: "README melaporkan F1 0,602 pada ambang 0,5. Hasil dapat berubah mengikuti data dan konfigurasi.",
      },
    ],
    lessonsLearned: [
      "Pemilihan ambang perlu mempertimbangkan biaya tindak lanjut dan pelanggan yang terlewat.",
      "Skor perlu divalidasi pada data terbaru sebelum digunakan untuk keputusan bisnis.",
    ],
    screenshots: [],
    coverImage: {
      src: "/projects/churn-pipeline.svg",
      alt: "Ilustrasi alur data pelanggan, pipeline model, dan skor churn",
    },
    githubUrl: "https://github.com/Niervash/customer_churn_prediction",
    repositories: [],
    demoUrl: null,
    presentationUrl: null,
    status: "partial",
    statusNote:
      "README dan kode pipeline publik telah ditinjau. Metrik adalah hasil yang dilaporkan README dan belum dijalankan ulang. Dashboard memerlukan model terlatih dan dataset lokal.",
    featured: true,
  },
  {
    id: 12,
    title: "Industrial Predictive Maintenance",
    slug: "industrial-predictive-maintenance",
    coverImage: { src: "/projects/industrial-maintenance.svg", alt: "Ilustrasi alur sensor mesin menuju prediksi perawatan" },
    category: ["Machine Learning", "Data Science"],
    tags: ["Industrial Analytics", "Predictive Maintenance"],
    description:
      "Pipeline klasifikasi kegagalan mesin dari data operasional, dengan fitur temperatur, kecepatan, torsi, dan keausan alat.",
    overview:
      "Kode menyiapkan dataset AI4I 2020 untuk klasifikasi target Machine failure. Modul fitur menghitung selisih temperatur dan daya, membagi data secara stratified, serta menyiapkan pipeline model Logistic Regression, Random Forest, dan XGBoost.",
    objective:
      "Mengeksplorasi klasifikasi indikasi kegagalan mesin untuk mendukung analisis predictive maintenance.",
    projectType: "Machine learning terapan dan predictive maintenance",
    users: "Analis data dan tim pemeliharaan industri sebagai pengguna sasaran konseptual.",
    problem:
      "Data sensor dan kondisi operasi perlu diolah menjadi indikasi kegagalan mesin yang dapat ditinjau oleh analis.",
    solution:
      "Kode membersihkan data, membentuk fitur operasional, menyiapkan transformasi numerik dan kategorikal, membangun pipeline klasifikasi, serta menyediakan fungsi evaluasi probabilitas kegagalan.",
    role: "",
    contributions: emptyContributions(),
    technologies: [
      { name: "Pandas", purpose: "Dependensi pengolahan data tabular." },
      { name: "Scikit-learn", purpose: "Pembagian data, transformasi fitur, pipeline, model, dan metrik evaluasi." },
      { name: "XGBoost", purpose: "Kandidat XGBClassifier yang tersedia pada modul model." },
      { name: "PyYAML", purpose: "Membaca konfigurasi dataset dan parameter model." },
      { name: "Joblib", purpose: "Dependensi serialisasi yang tercantum dalam requirements." },
    ],
    features: [
      { title: "Feature engineering", description: "Menghitung selisih temperatur proses dan udara serta daya dari torsi dan kecepatan rotasi." },
      { title: "Pipeline klasifikasi", description: "Modul model menyediakan Logistic Regression, Random Forest, dan XGBoost dengan preprocessing." },
      { title: "Evaluasi probabilitas", description: "Fungsi evaluasi menghitung accuracy, precision, recall, F1, average precision, dan ROC-AUC." },
    ],
    businessWorkflow: [
      { title: "Siapkan data operasi", description: "Gunakan data temperatur, kecepatan rotasi, torsi, dan keausan alat." },
      { title: "Analisis indikasi", description: "Pipeline klasifikasi dapat menghasilkan probabilitas kegagalan mesin dari fitur." },
      { title: "Tinjau risiko", description: "Analis meninjau skor sebagai masukan evaluasi kebutuhan pemeliharaan. Alur penggunaan operasional ini bersifat konseptual." },
    ],
    technicalWorkflow: [
      { title: "Baca dan bersihkan", description: "Modul data_prep membaca CSV, merapikan kolom, menghapus duplikat, dan menyaring target Machine failure." },
      { title: "Buat fitur", description: "Hitung Temperature difference dan Power dari temperatur, torsi, dan kecepatan rotasi." },
      { title: "Bagi data", description: "Konfigurasi membagi data secara stratified menjadi sekitar 60% train, 20% validation, dan 20% test." },
      { title: "Bangun pipeline", description: "StandardScaler memproses fitur numerik dan OneHotEncoder memproses Type. Modul model menambahkan kandidat classifier." },
      { title: "Evaluasi", description: "Fungsi evaluate_model mengubah probabilitas menjadi prediksi sesuai ambang dan menghitung metrik klasifikasi." },
    ],
    challenges: [
      { challenge: "Kegagalan mesin perlu dinilai dengan metrik yang sesuai.", solution: "Kode menyediakan precision, recall, F1, average precision, dan ROC-AUC selain accuracy.", reason: "Metrik tersebut membantu meninjau kualitas prediksi kelas kegagalan." },
    ],
    results: [],
    lessonsLearned: [],
    screenshots: [],
    githubUrl: "https://github.com/Niervash/machine-learning-industrial-predictive-maintanance",
    repositories: [],
    demoUrl: null,
    presentationUrl: null,
    status: "partial",
    statusNote:
      "Modul data_prep, feature, model, evaluation dan konfigurasi telah ditinjau. Hasil eksperimen dan eksekusi pipeline belum diverifikasi; tidak ada angka performa yang diklaim.",
    featured: true,
  },
];
