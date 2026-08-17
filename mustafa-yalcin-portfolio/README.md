# Mustafa Yalçın — Kişisel Web Sitesi & Proje / Yaşam Akışı Platformu

Mustafa Yalçın için geliştirilmiş modern, estetik, yüksek performanslı ve tam etkileşimli kişisel web sitesi.

---

## 🌟 Öne Çıkan Özellikler

1. **Geliştirici Vitrini (Projects Showcase)**:
   - Web, Mobil, AI, 3D ve Açık Kaynak kategorilerine göre anlık filtreleme.
   - Her proje için kapak görseli, etiketler, canlı demo & GitHub bağlantıları.
   - **Proje Ekleme & Düzenleme Modülü**: Tarayıcı üzerinden doğrudan fotoğraf yükleme (Base64) ve açıklama girme desteği.
   - **Proje Detay Modalı**: Tam ekran hikaye, çözülen problem ve teknoloji stack'i.

2. **Günlük Hayat & Geliştirici Akışı (Life Feed / Micro-Blog)**:
   - Fotoğraflı ve metinli anlık paylaşımlar (çalışma ortamı, kahve molaları, kod notları, milestone'lar).
   - İnteraktif reaksiyonlar (❤️ Beğen, 🔥 Harika, ☕ Kahve, 🚀 Milestone) ve dinamik sayaçlar.
   - Hızlı paylaşım yapma ve etiket filtreleri.

3. **Veri Güvencesi & Yedekleme**:
   - `localStorage` altyapısı sayesinde eklediğiniz tüm projeler ve paylaşımlar tarayıcınızda kalıcı olarak saklanır.
   - **JSON Dışa/İçe Aktarma (Export/Import)**: Verilerinizi tek tıkla `.json` yedeği olarak indirebilir ve dilediğiniz cihaza aktarabilirsiniz.
   - İstediğiniz zaman tek tıkla demo verilerine sıfırlayabilme.

4. **Kullanıcı Deneyimi & Tasarım**:
   - **Karanlık (Dark) & Aydınlık (Light) Tema** desteği.
   - **Canlı Arama (Ctrl + K)**: Tüm proje ve günlük paylaşımlar arasında anlık arama.
   - Fotoğraflar için tam ekran Lightbox önizleme.
   - %100 Mobil ve Tablet uyumlu responsive tasarım.

---

## 🚀 Çalıştırma & Önizleme

Projeyi herhangi bir HTTP sunucusu ile veya doğrudan tarayıcıda açarak kullanabilirsiniz:

### Seçenek 1: VS Code Live Server / Python HTTP
```bash
# Python ile yerel sunucu başlatmak için:
python -m http.server 3000
```
Tarayıcınızda `http://localhost:3000` adresine gidin.

### Seçenek 2: Doğrudan Açma
`index.html` dosyasına çift tıklayarak modern herhangi bir web tarayıcısında çalıştırabilirsiniz.

---

## 📁 Proje Dosya Yapısı

```
mustafa-yalcin-portfolio/
├── index.html          # Semantik HTML5, dialog modalları ve bileşen yapısı
├── style.css           # Modern CSS değişkenleri, Dark/Light tema ve animasyonlar
├── app.js              # State yönetimi, LocalStorage, arama ve etkileşim mantığı
├── assets/
│   └── images/         # Profil fotoğrafı, proje kapakları ve günlük yaşam görselleri
└── README.md           # Proje dokümantasyonu
```
