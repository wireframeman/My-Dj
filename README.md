# My DJ 8.1 Personal

Eigenständige Vorlage für private, nicht kommerzielle Spotify-Projekte auf Grundlage von My DJ 8.1. **Die unabhängige Einrichtung dieser Vorlage verändert die öffentliche Original-App nicht.** Diese Vorlage ist nicht selbst als zweite öffentliche, gemeinsam nutzbare App veröffentlicht. Eine Spotify-Nutzer-ID genügt nicht: Jede unabhängige App-Kopie benötigt genau eine Client-ID aus ihrer eigenen Spotify-Entwicklerregistrierung.

## 1. Eigene Website bereitstellen

1. Lade diesen Branch über **Code → Download ZIP** herunter und entpacke ihn.
2. Erstelle ein eigenes Repository (z. B. `my-dj-personal`). Kopiere nur die folgenden Dateien und optional diese README in das Stammverzeichnis:
   - `index.html`
   - `config.js`
   - `manifest.webmanifest`
   - `icon.svg`
   - `sw.js`

   Der Ordner `backup/` gehört zur früheren Entwicklung der Original-App und wird nicht benötigt. Keine Anmeldedaten übernehmen.
3. Aktiviere im eigenen GitHub-Repository **Settings → Pages → Deploy from a branch → main / (root)**. Beachte, dass GitHub Pages je nach Tarif ein öffentliches Repository erfordern kann: Niemals Geheimnisse oder Zugangsdaten veröffentlichen. Alternativ funktioniert ein eigener HTTPS-Webserver.
4. Öffne deine veröffentlichte Website (Beispiel: `https://DEIN-NAME.github.io/my-dj-personal/`). Im Zahnrad-Menü findest du die genaue Redirect URI.

## 2. Spotify-App registrieren

1. Öffne [Spotify Developer Dashboard](https://developer.spotify.com/dashboard) und melde dich mit deinem eigenen Spotify-Premium-Konto an.
2. Erstelle für dein eigenes privates Projekt eine neue Spotify-App. Trage Namen, Beschreibung, Website und die genaue Redirect URI aus Schritt 1 ein. Wähle die Web API. Beachte die Anforderungen des Dashboards.
3. Unter Settings findest du die **Client ID** (32 Zeichen). Nicht mit der Spotify-Nutzer-ID, einem Client Secret oder Access Token verwechseln.
4. Spotify erwartet eine exakt übereinstimmende HTTPS-Redirect-URI, einschließlich des abschließenden Schrägstrichs.

## 3. Konfiguration ausfüllen

Bearbeite die Datei `config.js` **in deinem eigenen Repository**:

```js
window.MY_DJ_PERSONAL_CONFIG = Object.freeze({
  clientId: "DEINE_CLIENT_ID",
  redirectUri: "https://DEIN-NAME.github.io/my-dj-personal/"
});
```

Setze die echten Werte ein und veröffentliche die Änderung. Diese Vorlage benutzt Authorization Code mit PKCE und benötigt **kein Client Secret**. Die Client-ID ist der öffentliche App-Bezeichner, kein Passwort. Niemals Token, Secret oder Spotify-Passwort in Dateien, GitHub oder die Datensicherung eintragen. Der Anmeldevorgang findet auf Spotify statt.

## 4. In Betrieb nehmen

- Öffne die eigene Seite und lade sie ggf. neu. Im Zahnrad-Menü muss die Konfiguration grün bestätigt werden.
- Tippe auf **Spotify verbinden** und bestätige die Berechtigungen bei Spotify.
- Starte kurz einen Song in Spotify auf deinem gewünschten Abspielgerät, lade eine Playlist und teste Start/Pause.
- Tippe auf **Abspielquelle ▾**, um verfügbare Spotify-Connect-Geräte zu sehen und die Wiedergabe zu übertragen. Nicht steuerbare Geräte sind gekennzeichnet. Bei gesperrtem Sonos (403 Restricted device) nutze Spotify auf dem iPad und, sofern unterstützt, AirPlay als Audioausgabe. Manche Connect-Geräte werden von der Web API nicht angezeigt.
- Für iPad/iPhone: Safari → Teilen → Zum Home-Bildschirm hinzufügen.
- Über das Buchsymbol öffnet sich das aktualisierte, offline verfügbare Handbuch mit Kapitel zur Einrichtung.

## 5. Sicherheit und Grenzen

- Separate Browser-Speicherung pro eigener Website und Client-ID. Anmeldetokens bleiben im Sitzungsspeicher. Eine Änderung der Registrierungs-ID nutzt eine neue lokale Datenablage; zuvor bei Bedarf JSON-Datensicherung erstellen.
- Die Datensicherung enthält Playlists, Verlauf und Einstellungen, aber keine Client-ID, Tokens oder Passwörter.
- Keine wechselnden IDs auf einem gemeinsamen öffentlichen My-DJ-Endpunkt. Spotify Personal erlaubt private, nicht kommerzielle Projekte und hat Benutzer- und Abfragegrenzen; die Vorlage ist nicht dazu gedacht, die Beschränkungen einer gemeinsamen App zu umgehen.
- Bei Fehler 403: Steht „Gerät gesperrt“, ein anderes Spotify-Connect-Gerät oder AirPlay auswählen; bei anderen 403-Fehlern Premium, Eigentümer/erlaubte Nutzer und Web-API-Zugriff prüfen. Bei 429 die angegebene Wartezeit beachten.
- Für Aktualisierungen die neuen Vorlagendateien in das eigene Repository übernehmen; die eigene `config.js` dabei beibehalten. Die Original-My-DJ-App aktualisiert private Kopien nicht automatisch.
- Die Live-Wiedergabe hängt von Spotify und den jeweiligen iPadOS-/Browserfunktionen ab. Audiodateien werden nicht in My DJ gespeichert.

### Spotify-Dokumentation

- [Personal und Business](https://developer.spotify.com/personal/documentation/web-api/concepts/access-tiers)
- [Spotify Connect-Geräte](https://developer.spotify.com/personal/documentation/web-api/reference/get-a-users-available-devices)
- [Redirect URIs](https://developer.spotify.com/personal/documentation/web-api/concepts/redirect_uri)
- [Entwicklerbedingungen](https://developer.spotify.com/personal/documentation/terms)
