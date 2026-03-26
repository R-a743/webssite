console.log("JS dosyası başarıyla bağlandı!");

const buton = document.getElementById("alertBtn");

if (buton) {
    buton.addEventListener("click", function() {
        let mesaj = prompt("Hangi vakayı araştırıyoruz dedektif?");
        if (mesaj) {
            alert("Anlaşıldı! " + mesaj + " vakası üzerinde çalışmaya başladık.");
        }
    });
} else {
    console.log("Hata: Buton bulunamadı, ID'sini kontrol et!");
}