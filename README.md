# WC Info

A small, Home Assistant-style web dashboard for the **Tesla Wall Connector Gen 3**, made for weak
single-board computers like the Orange Pi Zero 3.

> ⚠️ **Work in progress. Not tested on real hardware yet.**
> The web page was only tried with fake data. The Python server has never run on a Pi or talked to
> a real Wall Connector.

## English

**What it does**
- Shows everything the charger's local API reports: status, power, phases, temperatures, Wi-Fi,
  lifetime counters, graphs and charging sessions.
- No login and no dependencies: plain Python 3 and a plain HTML page.
- Turkish or English, with a light/dark theme that follows your system.
- Easy on the SD card. It writes one small batch every 15 minutes, and nothing at all while the
  charger is switched off.

**Try it**
```sh
WC_HOST=demo WC_PORT=8080 WC_LOG=0 python3 server.py   # fake charger, http://localhost:8080
sudo WC_HOST=<charger-ip> sh install.sh   # install as a service (Armbian/Debian)
```
Settings live in [wcinfo.env](wcinfo.env). To preview only the web page, use
`deno run -A tools/dev-preview.ts`.

## Türkçe

# WC Info

Home Assistant stili bir sayfada Tesla Wall Connector Gen3'ün bilgilerini gösteren hafif bir proje. Orange Pi Zero 3 gibi SBC'ler için tasarlanmıştır.

> ⚠️ **DİKKAT! Bu proje henüz yapım aşamasındadır ve gerçek donanımlarla test edilmemiştir!**
> Yalnızca web sayfası sahte veriyle test edilmiştir. Henüz proje gerçek bir SBC'de veya Wall Connector ile test edilmemiştir.

**Bu proje ne iş yapar?**
- Şarj ünitesinin yerel API'sindeki her şeyi gösterir: durum, güç, fazlar, sıcaklıklar, Wi-Fi,
  ömür boyu sayaçlar, grafikler ve şarj oturumları.
- Giriş yok, ek paket yok: düz Python 3 ve düz bir HTML sayfası.
- Türkçe/İngilizce arayüz; açık/koyu tema sistemi takip eder.
- SD kartı yormaz: 15 dakikada bir küçük bir toplu yazma yapar. Ünite kapalıyken diske hiç yazmaz.

**Denemek için**
```sh
WC_HOST=demo WC_PORT=8080 WC_LOG=0 python3 server.py   # sahte ünite, http://localhost:8080
sudo WC_HOST=<unite-ip> sh install.sh     # servis olarak kur (Armbian/Debian)
```
Ayarlar [wcinfo.env](wcinfo.env) dosyasında. Yalnızca web sayfasını önizlemek için:
`deno run -A tools/dev-preview.ts`.

## Credits / Teşekkürler

No code was copied. Knowledge of the undocumented API comes from these projects.
Kod kopyalanmadı; belgelenmemiş API hakkındaki bilgiler şu projelerden öğrenildi:

- [Home Assistant: Tesla Wall Connector integration](https://github.com/home-assistant/core/tree/dev/homeassistant/components/tesla_wall_connector)
  and its [tesla-wall-connector](https://github.com/einarhauks/tesla-wall-connector) library (Apache-2.0)
- [wallconnectorlog](https://github.com/mews-se/wallconnectorlog) by Martin Stockzell (MIT)
- [wallmonitor](https://github.com/zebraengine/wallmonitor) by Fernando Gonzalez (MIT)
- Icons: [Material Design Icons](https://pictogrammers.com/library/mdi/) by Pictogrammers

Not affiliated with Tesla. / Tesla ile bağlantılı değildir.

## License / Lisans

[GPL-3.0](LICENSE). You may use, change and share this project; shared modified versions must
stay under GPL-3.0 with their source available. / Bu projeyi kullanabilir, değiştirebilir ve
paylaşabilirsiniz; paylaşılan değiştirilmiş sürümler de kaynak koduyla birlikte GPL-3.0 altında
kalmalıdır.
