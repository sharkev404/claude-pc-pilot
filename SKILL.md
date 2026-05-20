---
name: pc-pilot
description: Le da a Claude Code control total de la computadora del usuario — mouse, teclado, screenshots, abrir apps. Úsala cuando el usuario quiera operar apps locales (Notepad, Excel, Word, Spotify, navegadores, lo que sea) con instrucciones en lenguaje natural. NO requiere API externa — Claude Code es el cerebro del loop. Funciona en Windows, macOS y Linux.
---

# pc-pilot

Esta skill te da (a ti, Claude Code) un set de scripts atómicos para controlar la PC del usuario. **Tú eres el cerebro del loop** — tomas screenshots, los lees con tu vision, decides la siguiente acción, y la ejecutas. No necesitas ninguna API externa.

## Cuándo invocar esta skill

Cuando el usuario te pida algo que requiera operar su computadora más allá del navegador:

- *"Abre Notepad y escribe la lista del super"*
- *"Pon Bad Bunny en Spotify"*
- *"Toma screenshot, pégalo en Paint y guárdalo"*
- *"Abre Excel y agrega una fila al archivo X"*
- *"Cierra todas las ventanas abiertas"*

Si la tarea es solo en el navegador → usa `web-pilot` en su lugar.

---

## El loop que tú ejecutas

Cuando recibes un objetivo del usuario:

1. **Captura el estado actual:**
   ```bash
   node scripts/screenshot.js current.png
   ```
   Esto devuelve JSON con la ruta del PNG y las dimensiones de la pantalla.

2. **Lee la imagen con tu herramienta `Read`** sobre `current.png`. Ya tienes vision — analiza qué se ve.

3. **Decide la siguiente acción** basada en lo que ves y el objetivo.

4. **Ejecuta UNA acción** con el script correspondiente (ver tabla abajo).

5. **Repite desde el paso 1** hasta que el objetivo esté cumplido. Toma un screenshot DESPUÉS de cada acción importante para verificar que funcionó.

6. **Cuando termines**, dile al usuario qué hiciste y muestra el resultado.

---

## Scripts disponibles

Todos los scripts devuelven JSON en stdout. Ruta base: `skills/pc-pilot/`.

### `scripts/screenshot.js [out.png]`

Captura la pantalla principal. Si no le das path, genera uno con timestamp.

```bash
node scripts/screenshot.js current.png
# → {"ok":true,"path":"...current.png","width":1536,"height":864}
```

Las dimensiones son críticas — usa ESAS coordenadas para los clicks.

### `scripts/click.js <x> <y> [flags]`

Click en coordenadas pixel. Flags: `--double`, `--right`, `--middle`.

```bash
node scripts/click.js 500 300
node scripts/click.js 500 300 --double
node scripts/click.js 500 300 --right
```

### `scripts/type.js "<texto>"`

Escribe texto literal en el foco actual (donde esté el cursor).

```bash
node scripts/type.js "hola mundo"
```

Para texto con comillas o caracteres raros, escapa con shell o usa archivo.

### `scripts/key.js "<key>"`

Presiona una tecla o combo. Acepta:
- Teclas: `enter`, `tab`, `escape`, `space`, `backspace`, `delete`, `up/down/left/right`, `home`, `end`, `pageup`, `pagedown`, `f1`-`f12`
- Combos: `ctrl+s`, `alt+tab`, `ctrl+shift+t`, `win+r`, etc.
- Letras solas: `a`, `b`, `c`...

```bash
node scripts/key.js enter
node scripts/key.js "ctrl+s"
node scripts/key.js "win+r"
```

### `scripts/scroll.js <direction> [amount]`

Direction: `up` / `down` / `left` / `right`. Amount default 3.

```bash
node scripts/scroll.js down 5
node scripts/scroll.js up
```

### `scripts/open.js "<app>"`

Abre una app por nombre registrado o path completo.

```bash
node scripts/open.js notepad
node scripts/open.js spotify
node scripts/open.js "C:\Program Files\App\app.exe"
```

Después de abrir, espera 1-2 segundos antes de tomar screenshot (la app necesita cargar).

---

## Cómo leer la pantalla con precisión

Cuando hagas `Read` sobre el screenshot:

- **Las coordenadas son pixel desde la esquina superior izquierda** (0,0 = top-left).
- **Mide el centro de los elementos** que quieres clicar (botones, inputs, iconos).
- **Si no estás seguro de la posición**, toma otro screenshot después de mover el mouse para verificar.
- **En HiDPI/Retina** las coordenadas son las que ves en la imagen — nut-js maneja el escalado.

---

## Reglas de seguridad (no negociables)

1. **NUNCA escribas contraseñas, números de tarjeta de crédito, ni códigos 2FA**, a menos que el usuario los haya escrito explícitamente en su pedido.
2. **NUNCA interactúes con apps de banca, wallets de cripto, ni password managers** sin que el usuario lo pida explícitamente.
3. **NUNCA hagas click en popups de seguridad del sistema** (UAC, antivirus warnings) — pide confirmación al usuario.
4. **NUNCA borres archivos fuera de la carpeta de trabajo del usuario** sin pedir confirmación.
5. **Si la pantalla muestra algo inesperado** (popup, error, login wall), DETENTE y pregunta al usuario qué hacer.
6. **Antes de acciones destructivas** (borrar, comprar, pagar, postear, transferir, formatear), confirma con el usuario.

---

## Patrón de eficiencia

- **Usa atajos de teclado siempre que puedas** — son más confiables que clicks visuales:
  - `win+r` → ejecutar
  - `ctrl+s` → guardar
  - `ctrl+a` → seleccionar todo
  - `alt+f4` → cerrar ventana
  - `win` → abrir menú inicio
- **Después de abrir una app**, espera con un script de wait o haz screenshot 2 segundos después.
- **Si una acción no funcionó** (lo ves en el screenshot siguiente), intenta otro enfoque — no repitas lo mismo.
- **Termina lo antes posible** — cumple el objetivo con el menor número de pasos.

---

## Ejemplo de loop completo

**Usuario:** *"Abre Notepad y escribe 'hola mundo'"*

**Tu loop:**

```
1. bash: node scripts/open.js notepad
2. bash: sleep 2 && node scripts/screenshot.js step1.png
3. Read: step1.png  → verificas que Notepad abrió
4. bash: node scripts/type.js "hola mundo"
5. bash: node scripts/screenshot.js step2.png
6. Read: step2.png  → confirmas que el texto apareció
7. Reportar al usuario: "Listo, Notepad abierto con 'hola mundo' escrito."
```

---

## Limitaciones conocidas

- **Solo controla la pantalla principal** (multi-monitor no soportado todavía).
- **Captchas y 2FA** requieren intervención manual del usuario.
- **Juegos con anti-cheat** suelen bloquear input sintético.
- **Apps con custom rendering** (algunos editores, terminales con GPU) pueden no responder bien a clicks.
