import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Gullata Gizlilik Politikası",
  description: "Gullata oyununun gizlilik politikası.",
}

export default function GullataPrivacyPageTr() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24">
      <article lang="tr" className="prose prose-neutral dark:prose-invert max-w-none">
        <h1>Gullata Gizlilik Politikası</h1>
        <p>Son güncelleme: 26 Aralık 2026 · <Link href="/gullata/privacy">English</Link></p>
        <p>Gullata, Oğuzhan Kertmen tarafından geliştirilen bir mobil oyundur. Bu sayfa oyunun hangi verileri, neden kullandığını anlatır. Oyunu oynamak için üyelik, e-posta ya da telefon numarası gerekmez.</p>
        <h2>Telefonunda kalan veriler</h2>
        <p>Jetonların, kostümlerin, rekorun, görevlerin, hikâyedeki yerin ve ses ayarların yalnızca telefonunda saklanır. Oyunu sildiğinde bunlar da silinir.</p>
        <h2>Sıralama</h2>
        <p>Sıralamanın çalışması için şu veriler Unity’nin sunucularına gönderilir ve orada saklanır:</p>
        <ul>
          <li>Senin için açılan rastgele bir oyuncu kimliği</li>
          <li>Oyundaki adın, puanın ve kostümün</li>
          <li>Bağlantı kurulurken IP adresin</li>
        </ul>
        <p>Adını, puanını ve kostümünü sıralamaya bakan herkes görebilir. Kendi adını yazarken gerçek adını kullanmamanı öneririz.</p>
        <h2>Reklamlar</h2>
        <p>Oyunda reklamları Google AdMob gösterir. Google bunun için şu verileri toplayabilir:</p>
        <ul>
          <li>Cihaz ya da uygulama kimlikleri</li>
          <li>IP adresi ve buna dayanan yaklaşık konum</li>
          <li>Gördüğün reklamlar ve onlarla etkileşimin</li>
          <li>Çökme ve performans bilgileri</li>
        </ul>
        <p>Bu veriler reklam göstermek, ölçmek ve kötüye kullanımı önlemek için kullanılır. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre’de reklam verileri için önce iznin sorulur. Kararını oyundaki Ayarlar bölümünde “Reklam izinleri” ile değiştirebilirsin. iPhone’da şu an uygulamalar arası izleme izni istemiyoruz.</p>
        <h2>Satın almalar ve çökme raporları</h2>
        <p>Oyun içinden bir şey satın alırsan ödemeyi Apple ya da Google işler, kart bilgilerini görmeyiz. Telefonunda geliştiricilerle paylaşımı açtıysan Apple ya da Google bize çökme raporu iletebilir.</p>
        <h2>Verilerin paylaşıldığı şirketler</h2>
        <p>Verilerini satmayız. Oyunun çalışması için yalnızca şu hizmetleri kullanırız ve veriler bu şirketlerin yurt dışındaki sunucularında işlenebilir:</p>
        <ul>
          <li>Google AdMob, reklamlar: <a href="https://policies.google.com/privacy">Google</a> gizlilik politikası</li>
          <li>Unity Authentication ve Leaderboards, sıralama: <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity</a> gizlilik politikası</li>
        </ul>
        <h2>Hukuki dayanak</h2>
        <p>Sıralama verilerini oyunun bu özelliğini sana sunabilmek için, kişiselleştirilmiş reklam verilerini iznin gereken yerlerde iznine dayanarak, kötüye kullanımı önlemeye yönelik verileri meşru menfaat kapsamında işleriz.</p>
        <h2>Haklarını kullanma ve silme</h2>
        <p>KVKK ve GDPR kapsamında verilerine erişmeyi, düzeltilmesini ya da silinmesini isteyebilir, işlenmesine itiraz edebilirsin. Sıralama kaydın sen silinmesini isteyene ya da sıralama sıfırlanana kadar saklanır; oyunu silmek bu kaydı kaldırmaz. Silmek için <a href="mailto:studios@kertmen.com.tr">studios@kertmen.com.tr</a> adresine sıralamadaki adını ve puanını yaz, en geç 30 gün içinde yanıtlarız. Bulunduğun ülkedeki veri koruma kurumuna şikâyet hakkın da vardır.</p>
        <h2>Çocuklar</h2>
        <p>13 yaşından küçük çocuklardan bilerek kişisel veri toplamayız. Çocuğunun bize veri ilettiğini düşünüyorsan yaz, sileriz.</p>
        <h2>Değişiklikler ve iletişim</h2>
        <p>Bu politika değişirse yeni hâlini bu sayfada yayımlar, üstteki tarihi güncelleriz. Veri sorumlusu: Oğuzhan Kertmen, <a href="mailto:studios@kertmen.com.tr">studios@kertmen.com.tr</a>.</p>
      </article>
    </div>
  )
}
