# Un Respiro — Aplicación Android de Acompañamiento Emocional

**Un Respiro** es una aplicación Android nativa construida con **Kotlin**, **Jetpack Compose**, **Material Design 3**, **Room**, **Navigation Compose** y **DataStore**, diseñada para ofrecer frases originales de acompañamiento emocional sin conexión a internet y con total privacidad en el dispositivo.

---

## 1. Contenido y categorías

La base de datos local incluye **8 categorías emocionales** y **1,600 frases originales en español** (exactamente **200 frases por categoría**), almacenadas localmente en `app/src/main/assets/quotes_bank.json` y cargadas de manera idempotente y validada en Room:

1. **Tristeza** (200 frases)
2. **Depresión** (200 frases)
3. **Melancolía** (200 frases)
4. **Amor** (200 frases)
5. **Soledad** (200 frases)
6. **Agradecimiento** (200 frases)
7. **Ansiedad** (200 frases)
8. **Alegría** (200 frases)

Cada frase cuenta con un `backgroundId` asociado a los recursos visuales incluidos localmente en `app/src/main/res/drawable-nodpi/` y `app/src/main/res/drawable/`.

---

## 2. Arquitectura y estructura del proyecto

```text
├── .github/workflows/android.yml          # Pipeline CI: validación, tests, lint y APK debug
├── build.gradle.kts / settings.gradle.kts # Configuración Gradle Kotlin DSL
├── gradle/libs.versions.toml              # Catálogo de versiones (Compose, Room, DataStore)
└── app/
    ├── build.gradle.kts
    ├── proguard-rules.pro
    └── src/
        ├── main/
        │   ├── AndroidManifest.xml        # Sin permiso INTERNET; privacidad local
        │   ├── assets/quotes_bank.json    # 8 categorías · 1,600 frases originales
        │   ├── res/
        │   │   ├── drawable-nodpi/        # Ilustraciones optimizadas offline
        │   │   ├── drawable/              # Vector jardín (Agradecimiento) e ícono
        │   │   ├── values/                # strings.xml y themes.xml
        │   │   └── xml/                   # data_extraction_rules.xml (sin respaldo externo)
        │   └── java/com/unrespiro/app/
        │       ├── UnRespiroApplication.kt
        │       ├── MainActivity.kt
        │       ├── domain/
        │       │   ├── model/Models.kt
        │       │   ├── random/CategoryQuoteSessionManager.kt
        │       │   └── validation/QuotesBankValidator.kt
        │       ├── data/
        │       │   ├── local/
        │       │   │   ├── UnRespiroDatabase.kt
        │       │   │   ├── entity/ (Category, Quote, Favorite, QuoteHistory)
        │       │   │   ├── dao/ (CategoryDao, QuoteDao, FavoriteDao, QuoteHistoryDao)
        │       │   │   └── seed/QuotesBankSeed.kt
        │       │   ├── preferences/UserPreferencesRepository.kt
        │       │   └── repository/UnRespiroRepository.kt
        │       └── ui/
        │           ├── theme/ (Color.kt, Type.kt, Theme.kt)
        │           ├── components/ (AppLogo.kt, CategoryBackdrop.kt)
        │           ├── navigation/ (Screen.kt, UnRespiroNavHost.kt)
        │           └── screens/ (welcome, home, category, favorites, history, help, settings)
        ├── test/java/com/unrespiro/app/   # Pruebas unitarias (validación 1,600 frases y motor aleatorio)
        └── androidTest/java/com/unrespiro/app/ # Pruebas Room e interfaz Compose
```

---

## 3. Seguridad emocional y privacidad

- **Sin conexión y sin recolección de datos**: No solicita permisos de ubicación, contactos ni red (`INTERNET` no declarado). Favoritos, historial y preferencias viven exclusivamente en el dispositivo y pueden borrarse desde **Configuración**.
- **Acceso visible a «Necesito apoyo»**: Disponible directamente en **Tristeza**, **Depresión**, **Soledad** y **Ansiedad**.
- **Línea de la Vida (México)**: `800 911 2000` (CONASAMA / Secretaría de Salud, gratuita y disponible 24 horas los 365 días del año). La llamada únicamente abre el marcador telefónico (`Intent.ACTION_DIAL`) mediante acción explícita de la persona usuaria.
- **Aviso**: *Un Respiro* es una herramienta de acompañamiento emocional y **no** realiza diagnósticos ni sustituye la atención psicológica o médica profesional.

---

## 4. Compilación y pruebas

### Requisitos
- **JDK 17**
- **Android Studio Ladybug / Meerkat** (o superior) con Android SDK Platform **35** y Build-Tools **35.0.0**
- **Gradle 8.10.2** (incluido en `gradle/wrapper/gradle-wrapper.properties` o mediante CI)

### Comandos de compilación y pruebas

```bash
# Validar pruebas unitarias (1,600 frases + motor aleatorio)
gradle testDebugUnitTest

# Ejecutar análisis estático Lint
gradle lintDebug

# Compilar APK de depuración
gradle assembleDebug
# Salida: app/build/outputs/apk/debug/app-debug.apk

# Ejecutar pruebas instrumentadas (con emulador o dispositivo conectado)
gradle connectedDebugAndroidTest
```

### Generación del APK de lanzamiento (Release)

1. Crear el keystore de firma (conservar en lugar seguro fuera del repositorio):
   ```bash
   keytool -genkeypair -v -keystore un-respiro-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias unrespiro
   ```
2. Configurar las credenciales de firma en `local.properties` o variables de entorno (`KEYSTORE_FILE`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`) y agregar `signingConfigs.release` en `app/build.gradle.kts`.
3. Compilar el APK o App Bundle firmado:
   ```bash
   gradle assembleRelease
   # o para Google Play:
   gradle bundleRelease
   ```
   Salida: `app/build/outputs/apk/release/app-release.apk` (o `app/build/outputs/bundle/release/app-release.aab`).

---

## 5. Integración continua (GitHub Actions)

El flujo `.github/workflows/android.yml` ejecuta automáticamente en cada `push` o `pull_request`:
1. Verificación íntegra de `quotes_bank.json` (8 categorías y 1,600 frases únicas).
2. Pruebas unitarias (`testDebugUnitTest`).
3. Android Lint (`lintDebug`).
4. Generación y carga del artefacto `app-debug.apk`.
