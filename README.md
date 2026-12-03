# PINGwinek

Publiczny panel stacji meteorologicznej PINGwinek. Backend: Supabase Edge Function `pwlink`, PostgreSQL, protokół PW-Link 1.1.

## GitHub Pages

Katalog `docs/`, gałąź `main`. Wgraj przygotowany `index.html` obok `config.js`. Ustaw Settings → Pages → Deploy from a branch → main → /docs. Plik `.nojekyll` wyłącza przetwarzanie Jekyll.

API: https://riebuqgapmqfdmzmnrfg.supabase.co/functions/v1/pwlink

Strona nie zapisuje danych i nie powinna zawierać kluczy HMAC, haseł ani klucza service_role. Zapis odbywa się przez podpisaną komunikację stacji z backendem. Wymaga konfiguracji sekretu stacji i testów fizycznego ESP32. Do czasu pierwszego pomiaru strona nie powinna wyświetlać symulowanych odczytów.
