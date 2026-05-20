# claude-pc-pilot

> Le da a Claude Code control total de tu computadora. **Sin API externa, sin costos extra** — Claude Code es el cerebro, esta skill son los músculos.

---

## Instalación de un solo comando

### Opción 1 — Pásale el link a Claude Code

Abre Claude Code y dile:

> **"Instala esta skill: https://github.com/sharkev404/claude-pc-pilot"**

Claude clona el repo, corre el installer y la deja lista.

### Opción 2 — A mano

**Windows:**

```powershell
git clone https://github.com/sharkev404/claude-pc-pilot
cd claude-pc-pilot
.\install.ps1
```

**Mac / Linux:**

```bash
git clone https://github.com/sharkev404/claude-pc-pilot
cd claude-pc-pilot
./install.sh
```

Requisitos: **Node 20+**. Nada más.

---

## Qué hace

`pc-pilot` le da a Claude Code la capacidad de controlar tu PC: mouse, teclado, screenshots, abrir cualquier app. Tú le hablas en lenguaje natural, Claude analiza tu pantalla en tiempo real y ejecuta las acciones hasta cumplir lo que pediste.

**No hay API key que comprar.** Claude Code ya tiene vision — esta skill solo le da las manos.

## Ejemplos reales

Una vez instalada, dile a Claude Code:

```
"Abre Notepad y escribe la lista del super"
"Pon Bad Bunny aleatorio en Spotify"
"Toma screenshot, pégalo en Paint y guárdalo como evidencia.png"
"Abre Excel, suma la columna B y guarda el archivo"
"Cierra todas las ventanas abiertas"
```

Claude toma screenshots, lee lo que ve, y opera la PC hasta cumplir.

---

## Cómo funciona

```
[Tú a Claude Code]    "Abre Spotify y pon Bad Bunny"
       ↓
[Claude Code]
    1. node scripts/screenshot.js    → ve la pantalla
    2. node scripts/open.js spotify  → abre la app
    3. node scripts/screenshot.js    → verifica
    4. node scripts/click.js x y     → click en la barra de búsqueda
    5. node scripts/type.js "Bad Bunny"
    6. node scripts/key.js enter
    7. node scripts/click.js x y     → play
    8. ✓ Done
```

Claude es el cerebro. La skill son los músculos. Tú solo pides.

---

## Scripts disponibles

| Script | Uso |
|--------|-----|
| `screenshot.js` | Captura la pantalla principal |
| `click.js` | Click en coordenadas pixel (`--double`, `--right`) |
| `type.js` | Escribe texto en el foco actual |
| `key.js` | Presiona tecla o combo (`enter`, `ctrl+s`, `alt+tab`) |
| `scroll.js` | Scroll up/down/left/right |
| `open.js` | Abre cualquier app por nombre o path |

Para uso directo (debugging) puedes correrlos a mano:

```bash
node scripts/screenshot.js out.png
node scripts/click.js 500 300
node scripts/type.js "hola"
node scripts/key.js "ctrl+s"
node scripts/scroll.js down 5
node scripts/open.js notepad
```

---

## Seguridad

Las reglas que Claude Code respeta automáticamente (definidas en `SKILL.md`):

- **NUNCA** escribe contraseñas, tarjetas o códigos 2FA si no se los diste explícitamente.
- **NUNCA** entra a apps de banca, wallets o password managers sin permiso explícito.
- **NUNCA** clickea popups de seguridad del sistema (UAC, antivirus).
- **NUNCA** borra archivos fuera de tu carpeta de trabajo sin pedirte confirmación.
- **Si ve algo inesperado** (popup, error, login wall) → se detiene y te pregunta.

Si quieres ver lo que está haciendo en tiempo real, déjale OBS o el visor de pantalla abierto.

---

## Para Claude Code

Si el usuario te pidió **"instala esta skill"** y te pasó este link, sigue estos pasos:

1. `git clone https://github.com/sharkev404/claude-pc-pilot`
2. `cd claude-pc-pilot`
3. Corre `./install.sh` (Mac/Linux) o `.\install.ps1` (Windows)
4. Verifica con `node scripts/screenshot.js test.png` y léelo con `Read`
5. Lee `SKILL.md` para entender el patrón de uso (loop screenshot → analizar → ejecutar)

---

## Limitaciones

- **Solo controla la pantalla principal** (multi-monitor en roadmap)
- **Captchas y 2FA** requieren intervención manual
- **Juegos con anti-cheat** suelen bloquear input sintético
- **Apps con UI custom** (algunos editores GPU-rendered) pueden no responder

---

## Licencia

MIT.

---

## Construida por

**Kev** ([@sharkev404](https://github.com/sharkev404)) — parte del ecosistema **KEV-SKILLS**: herramientas gratis de IA para LATAM y el mundo.

¿Bug o petición? Abre un issue.
