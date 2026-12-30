<div align="center">

<img src="docs/icon.png" width="96" height="96" alt="CodeCrafter" />

# CodeCrafter

**Un curso de programación que se juega como un RPG. Seis capítulos, 18 retos, seis jefes — resueltos en un editor que ejecuta tu código de verdad.**

[![License: MIT](https://img.shields.io/github/license/muhammertasci11/codecrafter?style=flat-square&label=license)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js-16.2.6-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Chapters](https://img.shields.io/badge/chapters-6%20%C2%B7%2018%20challenges-22d3ee?style=flat-square)
![Languages](https://img.shields.io/badge/languages-24-8b5cf6?style=flat-square)

[Sitio web](https://muhammertasci11.github.io/codecrafter/) &nbsp;·&nbsp; [Jugar la demo](https://codecrafter-chi.vercel.app/game) &nbsp;·&nbsp; [Releases](https://github.com/muhammertasci11/codecrafter/releases) &nbsp;·&nbsp; [Issues](https://github.com/muhammertasci11/codecrafter/issues)

[English](README.md) &nbsp;·&nbsp; [Türkçe](README.tr.md) &nbsp;·&nbsp; [Deutsch](README.de.md) &nbsp;·&nbsp; [Français](README.fr.md) &nbsp;·&nbsp; **Español** &nbsp;·&nbsp; [日本語](README.ja.md)

</div>

<p align="center">
  <img src="docs/shots/codecrafter-demo.gif" width="900" alt="Demo animada: la pantalla de bienvenida de CodeCrafter, el selector de lenguaje, una escena de introducción, un reto tipo cuestionario, un reto de código escrito en el editor Monaco y el cartel verde de éxito." />
</p>

<p align="center"><sub>Grabado desde la compilación local: elige un lenguaje, lee la escena de introducción, responde un cuestionario, escribe una línea de JavaScript en Monaco y mira cómo los tests se ponen en verde.</sub></p>

CodeCrafter enseña los fundamentos de la programación como un juego de rol. Seis capítulos — fundamentos, bucles, funciones, arrays, objetos y JavaScript moderno ES6+ — tienen tres retos cada uno y terminan con un jefe de tres fases. Los retos se resuelven en **Monaco**, el editor de VS Code, y el botón Ejecutar envía tu código al servidor, donde se ejecuta contra el script de pruebas del propio reto; la primera aserción que falla vuelve al cuadro de salida. Un capítulo sigue bloqueado hasta que cae su jefe.

La interfaz del juego está en turco. La pantalla de bienvenida está traducida a 17 idiomas de interfaz, y el contenido de los retos — enunciado, código inicial, script de pruebas y pista — existe para **24 lenguajes de programación**. JavaScript, Python y Java son los tres que realmente se ejecutan; los otros 21 llevan contenido de nivel conceptual.

> **Enlaces oficiales**
>
> - Sitio web: [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/)
> - Código: [github.com/muhammertasci11/codecrafter](https://github.com/muhammertasci11/codecrafter)
> - Demo alojada: [codecrafter-chi.vercel.app](https://codecrafter-chi.vercel.app/game) — una compilación anterior; este repositorio contiene la versión con Monaco. No hay APK ni ninguna otra descarga oficial.

## Por qué CodeCrafter

- **Código real, ejecutado de verdad.** Cada reto trae un archivo inicial, un script de pruebas y una pista. Lo que envías se ejecuta en el servidor (`/api/run`, `/api/run/python`, `/api/run/java`) y el error que ves es el que produjo tu código.
- **Un curso con columna vertebral.** Los seis capítulos se desbloquean uno tras otro. Cada uno termina con un jefe que plantea tres problemas seguidos detrás de una sola barra de vida; superar las tres fases abre el capítulo siguiente y otorga un punto de habilidad.
- **Sistemas de juego que llevan la cuenta.** 18 retos (14 de código, 2 de cuestionario, 2 de arrastrar y soltar), +50 XP y +2 monedas por cada uno superado, cinco de energía que se regeneran de a una cada 10 minutos, rachas diarias, ocho insignias de perfil, una tienda de monedas, cosméticos y un Códice de tarjetas giratorias para el concepto de cada capítulo.
- **24 lenguajes en una sola base de código.** Un archivo por lenguaje en `src/lib/challenges/` guarda el código inicial, las pruebas y la pista de los 18 retos; añadir un lenguaje es añadir un archivo de datos, no reescribir nada.
- **Se juega sin cuenta y se sincroniza si quieres.** El progreso vive en `localStorage`. Registrarse (usuario y contraseña con hash bcrypt) lo sincroniza con el servidor y te mete en la tabla de clasificación; el inicio de sesión con Google vía Firebase es opcional.
- **Web hoy, un caparazón Android en el árbol.** La aplicación es Next.js 16 (App Router) con React 19 y Tailwind CSS 4; en `android/` hay un proyecto Capacitor.

## Inicio rápido

1. **Elige un lenguaje** — la pantalla de bienvenida ofrece 24, de JavaScript y Python a Haskell y Julia. Tu elección decide el código inicial, el script de pruebas y la pista de todos los retos siguientes.
2. **Supera tres retos** — escribe código, responde un cuestionario o arrastra instrucciones hasta ordenarlas. Una respuesta incorrecta cuesta una de las cinco energías; la siguiente llega 10 minutos después de gastar la última.
3. **Derrota al jefe** — tres problemas seguidos detrás de una sola barra de vida. Superar las tres fases desbloquea el capítulo siguiente, otorga un punto de habilidad y muestra la siguiente escena de historia.
4. **Sube de nivel** — cada reto superado paga +50 XP y +2 monedas. Las monedas y la XP aparecen en tu perfil junto a la racha, las insignias y las habilidades; la tienda vende paquetes de energía, paquetes de monedas y quitar anuncios, y el Códice (pestaña «Yetenekler») guarda una tarjeta de concepto por capítulo.
5. **Sincroniza (opcional)** — regístrate para guardar el progreso en el servidor y aparecer en la tabla de clasificación.

## Jugar

| Dónde | Enlace | Qué obtienes |
|---|---|---|
| **Sitio web** | [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/) | Página de presentación en inglés y turco: el GIF de la demo, capturas, lista de capítulos, cómo funciona y preguntas frecuentes |
| **Demo alojada** | [codecrafter-chi.vercel.app/game](https://codecrafter-chi.vercel.app/game) | Una **compilación anterior** alojada, de antes de la versión con Monaco; puede tardar 15–20 segundos en despertar |
| **Compilación local** | `npm run dev` → `http://localhost:3000` | Este código: el editor Monaco, las tres rutas de ejecución, todo lo que sale en las capturas |

> **La demo alojada no es este código.** El despliegue de Vercel es anterior al editor Monaco y al flujo actual de capítulos. Ejecuta el repositorio en local para ver lo que muestran el GIF y las capturas. Las rutas de ejecución son route handlers de Next.js y necesitan un servidor Node, así que un alojamiento estático no basta; las rutas de Python y Java además requieren `python` y `javac`/`java` en el `PATH` de la máquina.

**Android.** `android/` contiene un caparazón Capacitor (`com.codecrafter.app`) que carga una URL alojada, y `.github/workflows/build-apk.yml` está escrito para compilar un APK. El flujo de trabajo está desactivado, nunca se ha publicado un APK y la configuración de Capacitor sigue apuntando a un antiguo host de Netlify; considera la compilación de Android inacabada.

## Cómo funciona

```mermaid
flowchart LR
    P["Jugador<br/>navegador"] --> W["Pantalla de bienvenida<br/>24 lenguajes"]
    W --> C["Capítulo<br/>3 retos"]
    C -->|"Ejecutar"| R["POST /api/run<br/>el servidor ejecuta el código contra las pruebas"]
    R -->|"superado"| X["+50 XP · +2 monedas"]
    R -->|"fallido"| E["−1 energía"]
    C -->|"3 retos superados"| B["Jefe<br/>3 fases · 3 PV"]
    B -->|"3 fases superadas"| N["Se abre el capítulo siguiente<br/>+1 punto de habilidad"]
    N --> C
```

- **Pantalla de bienvenida** — elige uno de los 24 lenguajes y uno de los 17 idiomas de interfaz. La elección se guarda en `localStorage` (`codecrafter_language`, `codecrafter_ui_language`) y decide qué contenido de retos se carga.
- **Retos** — tres tipos comparten un mismo marco: retos de código (Monaco y botón Ejecutar), retos de cuestionario (opción múltiple) y retos de arrastrar y soltar (ordenar las instrucciones). Tres por capítulo y luego el jefe.
- **Ejecución** — el botón Ejecutar envía por POST `{ code, tests }` a `/api/run` (JavaScript), `/api/run/python` o `/api/run/java`. La ruta envuelve ambas cadenas en un solo programa, lo ejecuta con un tiempo límite y devuelve `{ passed, error }`. La fase superada muestra el cartel de éxito del reto y paga la recompensa.
- **Energía y rachas** — cinco de energía por defecto. Una respuesta incorrecta cuesta una; se regenera una cada 10 minutos hasta cinco. Un nuevo día de juego alarga la racha del perfil.
- **Jefes** — tres fases por jefe y una barra de vida. Un intento fallido cuesta un corazón; superar las tres fases termina con el jefe, suma un punto de habilidad y avanza `currentSection`.
- **Persistencia** — `codecrafter_progress` en `localStorage` para el juego local. Con cuenta, `POST /api/progress/sync` guarda el mismo objeto en Turso (libSQL) o en un archivo SQLite local si Turso no está configurado.

## Funciones

| Función | Qué hace |
|---|---|
| **Editor Monaco** | El editor de VS Code con números de línea, resaltado de sintaxis para JavaScript, Python y Java, un tema oscuro propio y un archivo inicial por reto |
| **Pruebas que sí se ejecutan** | Cada reto tiene un script de pruebas real; el servidor ejecuta código y pruebas juntos y devuelve el primer mensaje de error |
| **Tres tipos de reto** | Código (14), cuestionario (2) y arrastrar y soltar (2) repartidos en seis capítulos |
| **Seis jefes de tres fases** | Demonio de sintaxis, Monstruo del bucle infinito, Rey del código, Maestro de arrays, Monstruo JSON y Titán ES6, cada uno con pistas y barra de vida |
| **XP, monedas, energía, rachas** | +50 XP y +2 monedas por reto superado, cinco de energía que se regeneran, un contador de racha diaria |
| **Ocho insignias** | Logros de perfil, desde el primer reto hasta los 18 retos y los seis jefes |
| **Códice** | Seis tarjetas giratorias — concepto por un lado, código de ejemplo por el otro — con progreso por capítulo |
| **Tienda y cosméticos** | Paquetes de energía, paquetes de monedas, quitar anuncios, VIP (precios en `PurchaseService.ts`), aspectos y conmutadores de anuncios |
| **24 lenguajes** | JavaScript, Python y Java con motor de ejecución; 21 lenguajes más con código inicial, pruebas y pistas |
| **17 idiomas de interfaz** | La pantalla de bienvenida elige su idioma de interfaz con independencia del lenguaje del reto |
| **Cuentas y sincronización** | Registro de usuario y contraseña con hash bcrypt, inicio de sesión con Google vía Firebase opcional, sincronización del progreso, clasificación de los 50 primeros |
| **Anuncios y pagos** | Bloques de AdSense en la web si están configurados, utilidades de vídeo recompensado e intersticial, enlaces de pago de Gumroad y verificación de licencias |
| **Web y Android** | Compilación de producción de Next.js; caparazón Capacitor en `android/` (sin APK publicado) |

## Capturas

| Mapa de capítulos | Editor de retos |
|:--:|:--:|
| ![Mapa de capítulos](docs/shots/map.jpg) | ![Editor de retos](docs/shots/editor.jpg) |

| Combate contra el jefe | Reto superado |
|:--:|:--:|
| ![Combate contra el jefe](docs/shots/boss.jpg) | ![Reto superado](docs/shots/challenge.jpg) |

| Códice | Elige un lenguaje |
|:--:|:--:|
| ![Códice](docs/shots/codex.jpg) | ![Selector de lenguaje](docs/shots/language-select.jpg) |

| Tienda de monedas | Perfil |
|:--:|:--:|
| ![Tienda de monedas](docs/shots/shop.jpg) | ![Perfil](docs/shots/profile.jpg) |

<sub>Todas las capturas son recortes de 1440×900 de la compilación local en ejecución (interfaz del juego en turco).</sub>

## Arquitectura

| Componente | Responsabilidad |
|---|---|
| `src/app/page.tsx` | La página de presentación turca de la propia aplicación web |
| `src/app/game/page.tsx`, `src/app/game/client.tsx` | Caparazón del juego: enrutado de vistas, navegación, ventana de inicio de sesión, disparadores de sincronización |
| `src/lib/gameState.tsx` | Contexto de React: modelo de progreso, lógica de XP/monedas/energía/racha, lista de lenguajes, persistencia en `localStorage` |
| `src/lib/gameData.ts` | Seis secciones, 18 retos, seis jefes, escenas de historia, catálogo de habilidades |
| `src/lib/challenges/*.ts` | Un archivo por lenguaje (24 archivos): código inicial, pruebas y pista para cada reto |
| `src/lib/codexData.ts`, `src/lib/cosmeticsData.ts` | Tarjetas de concepto del Códice y objetos cosméticos |
| `src/lib/i18n.ts` | 17 traducciones de interfaz para la pantalla de bienvenida y los nombres de los 24 lenguajes |
| `src/components/ChallengeScreen.tsx` | Marco del reto y los tipos de código, cuestionario y arrastrar y soltar |
| `src/components/BossFight.tsx` | Combate contra el jefe en tres fases con barra de vida |
| `src/components/SkillTree.tsx` | El Códice: seis tarjetas de concepto giratorias |
| `src/components/Profile.tsx`, `HesabimModal.tsx`, `shop/ShopScreen.tsx` | Perfil, insignias, tienda, conmutador de anuncios y compras |
| `src/components/Leaderboard.tsx` | Clasificación de los 50 primeros |
| `src/app/api/run/route.ts`, `run/python/route.ts`, `run/java/route.ts` | Rutas de ejecución de código |
| `src/app/api/auth/*`, `progress/sync`, `leaderboard` | Cuentas, sincronización del progreso y clasificación |
| `src/app/api/payment/*`, `ads/*` | Pago y verificación de Gumroad, extremos de ingresos por anuncios |
| `src/lib/db/index.ts` | Conexión Turso / SQLite local y esquema |
| `src/components/ads/*`, `src/lib/ads/*` | Bloques de AdSense, servicios de anuncios para móvil y web, vídeo recompensado |
| `android/` | Caparazón Android de Capacitor |

**Rutas de la API**

| Ruta | Método | Propósito |
|---|---|---|
| `/api/auth/register`, `/api/auth/login` | POST | Crear una cuenta o iniciar sesión; devuelve un token bearer |
| `/api/progress/sync` | GET, POST | Leer o reemplazar el progreso guardado del jugador con sesión iniciada |
| `/api/leaderboard` | GET, POST | Los 50 primeros por puntuación, o enviar una nueva puntuación |
| `/api/run`, `/api/run/python`, `/api/run/java` | POST | Ejecutar `{ code, tests }` y devolver `{ passed, error }` |
| `/api/payment`, `/api/payment/verify` | POST | Enlace de producto de Gumroad, verificación de licencia de Gumroad |
| `/api/ads/earn`, `/api/ads/withdraw` | POST | Acreditar o retirar ingresos por anuncios en la cuenta con sesión iniciada |

## Ejecución del código enviado

Las tres rutas de ejecución ejecutan todo lo que envía el navegador. Ese es el sentido del juego y también su principal limitación.

| Ruta | Lenguaje | Cómo se ejecuta un envío | Tiempo límite |
|---|---|---|---|
| `POST /api/run` | JavaScript | Contexto `vm` de Node | 2 s |
| `POST /api/run/python` | Python | Archivo `.py` temporal, proceso hijo `python` | 5 s |
| `POST /api/run/java` | Java | Carpeta temporal con `Main.java`, `javac -d` y luego `java -cp` | 10 s de compilación, 5 s de ejecución |

- **Petición** `{ "code": "...", "tests": "..." }`; **respuesta** `{ "passed": true }` o `{ "passed": false, "error": "..." }`. Un envoltorio corto combina código y pruebas e imprime `ALL_TESTS_PASSED` solo cuando todas las pruebas pasan.
- **Un contexto `vm` de Node no es una frontera de seguridad**, y un proceso hijo tampoco. Tal como está desplegado, un envío puede leer y escribir archivos a los que llega el proceso del servidor, salir a la red y consumir CPU hasta el tiempo límite. Ejecuta esta compilación para ti, para una clase o para un grupo de confianza, no como una caja de arena pública abierta.
- **Lo que necesita un despliegue público** — una de estas opciones: un contenedor desechable por ejecución (nsjail, gVisor, Firecracker) o un servicio de ejecución de terceros; bloquear la salida a la red y la escritura en disco; un límite estricto de tiempo y memoria; limitación de tasa delante de las rutas.
- **Las cuentas también son de nivel demo.** El token bearer es la codificación base64 de `id:usuario`, no un token firmado, así que se puede falsificar. La puntuación de la clasificación (`10 × retos + 50 × jefes`) y los importes de ingresos por anuncios los calcula el cliente. No uses aquí una contraseña que te importe. Consulta [SECURITY.md](SECURITY.md).

## Compilar desde el código fuente

Requiere Node.js 20 o superior. Python 3 y un JDK solo son necesarios para `/api/run/python` y `/api/run/java`.

```bash
git clone https://github.com/muhammertasci11/codecrafter.git
cd codecrafter
npm install
cp .env.example .env.local   # opcional: Turso, Gumroad, AdSense
npm run dev                  # http://localhost:3000
```

Para una compilación de producción: `npm run build` y luego `npm run start`. Sin `TURSO_DATABASE_URL` las tablas se crean en `data/codecrafter.db` (se puede cambiar con `DB_PATH`).

| Variable | Efecto cuando está definida |
|---|---|
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | Cuentas, progreso y clasificación se guardan en Turso (libSQL) en lugar del archivo SQLite local |
| `GUMROAD_TOKEN`, `GUMROAD_PRODUCT_ID` | `/api/payment` resuelve la URL corta de Gumroad del producto; sin ellas, la ruta responde en modo demo con un enlace al juego alojado |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID`, `NEXT_PUBLIC_ADSENSE_AUTO_ADS`, `NEXT_PUBLIC_ADSENSE_BANNER_SLOT`, `NEXT_PUBLIC_ADSENSE_INTERSTITIAL_SLOT`, `NEXT_PUBLIC_ADSENSE_NATIVE_SLOT` | Bloques de AdSense; vacío significa que no se muestra publicidad |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID` | Activa el botón de inicio de sesión con Google; vacío lo oculta |

Nunca hagas commit de `.env.local`. Las configuraciones de Vercel y Netlify (`vercel.json`, `netlify.toml`) están en el repositorio.

## Preguntas frecuentes

**¿La demo alojada es este mismo código?** No. `codecrafter-chi.vercel.app` es un despliegue anterior a la versión con Monaco. Todo lo que muestran las capturas y el GIF sale del repositorio tal como está.

**¿Qué es gratis y qué está monetizado?** El código es de licencia MIT y el juego se puede jugar entero en local sin ninguna clave. La compilación alojada lleva bloques de AdSense opcionales, paquetes de monedas y energía, quitar anuncios por 4,99 $ y un botón de juego completo por 9,99 $; todas esas superficies quedan ocultas o inertes cuando no se configuran sus variables de entorno y el producto de Gumroad.

**¿Puedo jugar sin cuenta?** Sí. El progreso se guarda en el navegador. Registrarse lo sincroniza con el servidor, y esa sincronización es la que te mete en la clasificación.

**¿Qué lenguajes se pueden ejecutar de verdad?** JavaScript, Python y Java, mediante las tres rutas de ejecución. Los otros 21 lenguajes (TypeScript, C#, C++, C, Go, Rust, Kotlin, Swift, PHP, Ruby, Scala, Dart, R, Haskell, Lua, Perl, Julia, SQL, Bash, HTML, CSS) tienen código inicial, pruebas y pistas para los 18 retos, pero pulsar Ejecutar llama a una ruta que aún no existe.

**¿Está traducida la interfaz?** La pantalla de bienvenida habla 17 idiomas de interfaz. El resto de la interfaz del juego y los enunciados de los retos están en turco; el contenido de los retos en sí existe en 24 lenguajes.

**¿Hay aplicación para Android?** Como descarga, no. `android/` contiene un caparazón Capacitor y hay un flujo de trabajo de APK, pero el flujo está desactivado y no se ha publicado ningún APK. El archivo `public/version.json` sigue anunciando la URL del APK de una versión que nunca se publicó.

**¿Por qué un combate contra el jefe se detiene tras tres respuestas incorrectas?** Un jefe tiene tres puntos de vida y tres fases. Cada respuesta incorrecta cuesta un corazón y una energía; perder los tres corazones (o la última energía) termina el intento. Reintentar reinicia al jefe desde la primera fase con la barra de vida llena; superar una fase rellena la barra para la siguiente.

**¿Cómo añado un lenguaje o un reto?** Añade o edita un archivo en `src/lib/challenges/` (uno por lenguaje, indexado por id de reto) y registra el id en `src/lib/gameData.ts` y `src/lib/gameState.tsx`. Lee antes [CONTRIBUTING.md](CONTRIBUTING.md); los pull requests pequeños y enfocados son los más fáciles de revisar.

**¿El proyecto compila ahora mismo?** Sí: `npm run build` termina con 15 páginas y 11 rutas de API sobre Next.js 16.2.6.

## Hoja de ruta

No hay un calendario de versiones fijo. Lo que se sabe inacabado, en orden aproximado de importancia:

- **Aislar las rutas de ejecución** (contenedor o servicio de ejecución, salida a la red bloqueada, límites de tasa) antes de abrir un despliegue al público.
- **Sesiones firmadas** en lugar del token bearer en base64, y cálculo de la puntuación en el servidor para la clasificación.
- **Motores de ejecución para más lenguajes** — el contenido de otros 21 ya está escrito.
- **Un APK que se instale y apunte a un servidor en vivo** — activar el flujo de trabajo, actualizar `capacitor.config.json` y `public/version.json`.
- **Una pantalla de habilidades** — los puntos de habilidad se otorgan y se cuentan en el perfil, y en `gameData.ts` hay seis habilidades definidas, pero todavía no existe una pantalla para gastarlos.

Las ideas y los informes de errores se siguen en [Issues](https://github.com/muhammertasci11/codecrafter/issues).

## Contribuir

Los pull requests y los informes de errores son bienvenidos. Abre primero un issue para los cambios grandes, mantén cada pull request enfocado y explica cómo lo probaste. Ejecuta `npm run build` y `npm run lint` antes de abrir un PR; si el cambio es visual, incluye una captura. Los cambios en el contenido de los retos deben mantener la forma existente (código inicial, pruebas y pista) para que los otros 23 archivos de lenguaje sigan alineados. La lista completa está en [CONTRIBUTING.md](CONTRIBUTING.md).

## Idiomas

Esta documentación existe en seis idiomas.

[English](README.md) &nbsp;·&nbsp; [Türkçe](README.tr.md) &nbsp;·&nbsp; [Deutsch](README.de.md) &nbsp;·&nbsp; [Français](README.fr.md) &nbsp;·&nbsp; **Español** &nbsp;·&nbsp; [日本語](README.ja.md)

## Autor

**[Muhammer Taşçı](https://muhammertasci11.github.io/)** — estudiante de Ingeniería Mecatrónica, desarrollador de software y automatización.

## Licencia

MIT — consulta [LICENSE](LICENSE).
