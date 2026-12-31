<div align="center">

<img src="build/icon.png" alt="AnyTime" width="110" />

# AnyTime

### Imputa tus horas en segundos. Un pequeño reloj te recuerda el resto.

Aplicación de escritorio para **Windows y Linux**, **ligera, privada y 100 % local**, para registrar el tiempo que dedicas a cada proyecto.

<br />

![Windows](https://img.shields.io/badge/Windows-10%20%7C%2011-0078D4?style=for-the-badge&logo=windows11&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-AppImage%20%7C%20.deb-FCC624?style=for-the-badge&logo=linux&logoColor=black)
![Electron](https://img.shields.io/badge/Electron-45-47848F?style=for-the-badge&logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
<br />
![SQLite](https://img.shields.io/badge/SQLite-local-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Tests](https://img.shields.io/badge/tests-109%20unit%20%2B%2024%20E2E-22C55E?style=for-the-badge&logo=vitest&logoColor=white)
![Offline](https://img.shields.io/badge/Internet-no%20necesario-64748B?style=for-the-badge)

<br />

[🌐 Tareas comunes](#-novedad-v12-tareas-comunes-a-todos-los-proyectos) ·
[🆕 Novedades v1.1](#-novedades-v11) ·
[✨ Características](#-características) ·
[📸 Capturas](#-capturas) ·
[⬇️ Instalación](#️-instalación) ·
[📖 Guía de uso](#-guía-de-uso) ·
[🛠️ Desarrollo](#️-desarrollo) ·
[🏗️ Arquitectura](#️-arquitectura)

</div>

---

<img src="docs/screenshots/imputar.png" alt="Pantalla de imputación de horas" width="100%" />

## 🆕 Novedades v1.6

- **Nuevo nombre: AnyTime** (antes «Gestor de Horas»). Se instala encima de la versión anterior y **conserva tus datos**, que siguen en la misma carpeta de siempre.
- **📅 Día no laborable** en **Imputar horas**: marca un festivo o un puente con un clic. Ese día deja de tener jornada: no cuenta como pendiente en las estadísticas, no lanza recordatorios, no se imputan rutinas automáticas y las vacaciones se lo saltan. Lo que ya estuviera imputado se conserva, y se puede deshacer con **Marcar como laborable**. Igual que los horarios, vale para todos los usuarios de la app.
- **Código repetido**: además del aviso al escribirlo, al guardar tienes que **aceptarlo** expresamente.

## 🆕 Novedad v1.5: proyectos con el mismo código

En algunas empresas varios proyectos comparten código. Ahora puedes crearlos: al escribir un código que ya existe, la app te **avisa** («Ya existe un proyecto con el código…») y te deja **crearlo si lo aceptas**. En **Histórico** aparece el panel **# Horas por código**, con la **suma de cada código** y, si lo usan varios proyectos, el **desglose por nombre** (horas y % de cada uno). La exportación a Excel incluye una hoja **«Por código»** con ese resumen. Lo único que no se permite es repetir a la vez código **y** nombre, porque esos dos proyectos no se podrían distinguir.

## 🆕 Novedades v1.4

<table>
<tr>
<td width="33%" valign="top">

### 🔁 Rutinas
¿Haces las mismas tareas cada mañana? Guárdalas como una **rutina** (proyecto, tipo, horas y descripción de cada tarea) y en **Imputar horas** pulsa **Imputar** para registrarlas todas de golpe. También puedes crearla desde las tareas de un día con **«Guardar las tareas de este día como rutina»**. Si activas ⚡ **Imputar automáticamente**, se registra sola una vez cada día laborable al abrir la app (nunca en fines de semana ni en días con vacaciones o baja). Si no cabe entera en la jornada, se imputa lo que quepa.

</td>
<td width="33%" valign="top">

### 🗓️ Horarios
En **Configuración → Horarios y jornada** defines las horas de **cada día de la semana** (p. ej. L-J 8,25 h y V 7 h) y puedes tener varios horarios: el **principal** y los de **temporada**, que se aplican solos en su periodo (p. ej. **verano** del 15/06 al 15/09, L-V 7 h). El límite diario, las ausencias, los recordatorios y las estadísticas usan la jornada de cada día.

</td>
<td width="33%" valign="top">

### 🎨 Más personalización
**12 colores** de acento más uno **libre** con selector, **6 paletas** (Clásica, Cálida, Nórdica, Bosque, Grafito y Contraste/negro puro), **fondos de pantalla** (Aurora, Atardecer, Océano, Pradera, Puntos, Cuadrícula, Ondas o **tu propia imagen**), intensidad del fondo y **paneles de cristal**.

</td>
</tr>
</table>

## 🌐 Novedad v1.2: tareas comunes a todos los proyectos

¿Una reunión de equipo, una actualización de una librería compartida o una formación que afecta a **todos** los proyectos? Impútala **una sola vez** al proyecto especial **🌐 Todos los proyectos** y decide después, en las estadísticas, cómo verla.

<table>
<tr>
<td width="50%"><img src="docs/screenshots/reparto-sin.png" alt="Sin repartir" /><p align="center"><b>Sin repartir</b>: las tareas comunes en su propia línea</p></td>
<td width="50%"><img src="docs/screenshots/reparto-proporcional.png" alt="Reparto proporcional" /><p align="center"><b>Proporcional</b>: horas directas + parte común de cada proyecto</p></td>
</tr>
</table>

| Vista | Cómo se reparte |
|---|---|
| **Sin repartir** | Aparecen como una línea propia, 🌐 *Todos los proyectos*. |
| **Proporcional** | Cada proyecto recibe una parte según las horas que le has dedicado en el periodo. Quien más trabajo tiene, más carga común asume. |
| **A partes iguales** | Se divide por igual entre los proyectos con horas en el periodo. |

> [!IMPORTANT]
> **¿Por qué no se reparte al guardar?** Repartir 1 h entre 3 proyectos daría 0,33 h a cada uno. Eso rompe los tramos de 15 minutos y descuadra las imputaciones (el famoso «proyecto con 2,64 h»). Además, el reparto quedaría congelado aunque cambie el trabajo del periodo.
>
> Por eso la tarea común se **guarda tal cual**, con horas exactas y en tramos de 15 minutos, y **el reparto es solo una vista** que se calcula al consultar. Los decimales aparecen únicamente en las estadísticas y **el total siempre cuadra**.

**Cómo se usa:**
1. En **Proyectos**, pulsa **Configurar** en *Tareas comunes (todos)*. Se crea el proyecto «Todos los proyectos» con el código `COMUN`.
2. Al imputar, elige **🌐 Todos los proyectos (tarea común)** en el selector de proyecto, con su tipo de trabajo y sus horas como cualquier otra tarea. Cuenta para tu jornada.
3. En **Histórico → Estadísticas**, elige *Sin repartir*, *Proporcional* o *A partes iguales*. La elección se recuerda.

Detalles:
- Si en el periodo ningún proyecto tiene horas directas, se reparte entre los proyectos activos.
- Si filtras por un proyecto, verás la parte común que le corresponde dentro del conjunto.
- Las vacaciones y las bajas no participan en el reparto.

## 🆕 Novedades v1.1

<table>
<tr>
<td width="50%" valign="top">

### 🌙 Modo noche y temas
Tema **claro**, **oscuro** o el **del sistema**, y cinco colores de acento: azul, violeta, verde, naranja y rosa. Puedes cambiar entre claro y oscuro con un clic desde el menú lateral 🌗.

</td>
<td width="50%" valign="top">

### 📋 Duplicar tareas
¿Haces lo mismo en varios proyectos? Pulsa **Duplicar** 📄 en cualquier tarea (del día o del histórico) o **Repetir última tarea**. Cambia el proyecto o lo que quieras y guárdala como un **registro nuevo**.

</td>
</tr>
<tr>
<td valign="top">

### 📈 Estadísticas
Nueva pestaña en el **Histórico**: horas y **% por proyecto**, jornada esperada, **cobertura**, media diaria, reparto por tipo, evolución diaria y la lista de **días por completar**, con un botón para imputarlos. Hay periodos rápidos: esta semana, este mes, mes pasado y este año.

</td>
<td valign="top">

### 🌴 Vacaciones y 🩺 baja
Configura los **proyectos especiales** de Vacaciones y Baja, y registra un día o un periodo entero de golpe. Los fines de semana se saltan solos, los días ya completos se respetan y puedes registrar medias jornadas. Esos días cuentan como jornada completada.

</td>
</tr>
</table>

## ✨ Características

<table>
<tr>
<td width="50%" valign="top">

### ⏱️ Imputación ultrarrápida
Tramos de **15 minutos**, botones −/+, atajos rápidos y el botón **«Resto»**, que completa tu jornada con un clic. Guardas con <kbd>Ctrl</kbd> + <kbd>Enter</kbd>.

</td>
<td width="50%" valign="top">

### 📊 Tu jornada de un vistazo
Horas **imputadas**, **pendientes** y **% completado** con barra de progreso. Se pone en verde cuando terminas el día.

</td>
</tr>
<tr>
<td valign="top">

### 🕐 Reloj flotante
Una ventanita **siempre visible**, que puedes arrastrar adonde quieras y que deja pasar los clics a lo que hay debajo. Un anillo muestra tu progreso del día y con un clic vuelves a la app.

</td>
<td valign="top">

### 🔔 Recordatorios que no molestan
Cada 15, 30, 45, 60 o 90 min, o el intervalo que tú elijas, el reloj **se agita** y **suena** un aviso suave. Puedes posponerlos, pausarlos o dejar que se silencien solos cuando la jornada está completa.

</td>
</tr>
<tr>
<td valign="top">

### 🗂️ Histórico tipo Excel
Ordena, busca y filtra por usuario, proyecto, tipo y fechas, con el **total de horas** de lo que ves. Exporta a **Excel (.xlsx)** o **CSV** con un clic.

</td>
<td valign="top">

### 🔒 Tus datos, solo tuyos
Sin servidores, cuentas, nube ni telemetría. Todo se guarda en tu PC, con **copia de seguridad automática diaria** y exportación e importación para cambiar de equipo.

</td>
</tr>
</table>

## 📸 Capturas

<table>
<tr>
<td colspan="2"><img src="docs/screenshots/estadisticas.png" alt="Estadísticas" /><p align="center"><b>Estadísticas</b>: horas y % por proyecto, cobertura de la jornada y días pendientes</p></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/modo-noche.png" alt="Modo noche" /><p align="center"><b>Modo noche</b> 🌙</p></td>
<td width="50%"><img src="docs/screenshots/modo-noche-estadisticas.png" alt="Estadísticas en modo noche" /><p align="center"><b>Estadísticas</b> en modo noche</p></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/duplicar.png" alt="Duplicar tarea" /><p align="center"><b>Duplicar</b>: copia una tarea y cambia el proyecto</p></td>
<td width="50%"><img src="docs/screenshots/ausencia.png" alt="Registrar ausencia" /><p align="center"><b>Ausencias</b>: vacaciones o baja por periodos</p></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/historico.png" alt="Histórico" /><p align="center"><b>Histórico</b>: filtros, orden, totales y exportación</p></td>
<td width="50%"><img src="docs/screenshots/proyectos.png" alt="Proyectos" /><p align="center"><b>Proyectos</b>: activos, inactivos y búsqueda</p></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/configuracion.png" alt="Configuración" /><p align="center"><b>Configuración</b>: jornada, avisos, sonido y copias</p></td>
<td width="50%" align="center">
<br />
<img src="docs/screenshots/reloj.png" alt="Reloj flotante" width="84" />
&nbsp;&nbsp;&nbsp;&nbsp;
<img src="docs/screenshots/reloj-aviso.png" alt="Reloj flotante avisando" width="84" />
<p><b>Reloj flotante</b><br />en reposo (con el progreso del día) · <span>🟠</span> avisando</p>
<p>
<b>Clic</b> → abre la imputación<br />
<b>Arrastrar</b> → lo mueves (recuerda la posición)<br />
<b>Clic derecho</b> → posponer · pausar · salir
</p>
</td>
</tr>
</table>

## ⬇️ Instalación

> [!TIP]
> No necesitas instalar Node.js ni nada más. Basta con el instalador de tu sistema.

| Sistema | Fichero | Cómo se genera |
|---|---|---|
| 🪟 Windows 10/11 | `AnyTime-Setup-x.y.z.exe` | `npm run dist` |
| 🐧 Ubuntu / Debian / Mint / Pop!_OS | `AnyTime-x.y.z-amd64.deb` | `npm run dist:linux` |
| 🐧 Cualquier distribución (Fedora, Arch, openSUSE…) | `AnyTime-x.y.z-x86_64.AppImage` | `npm run dist:linux` |

### 🪟 Windows

1. Descarga **`AnyTime-Setup-x.y.z.exe`**.
2. Ejecútalo. Si Windows SmartScreen muestra un aviso, pulsa **Más información → Ejecutar de todas formas** (el instalador no está firmado con un certificado de empresa).
3. Elige la carpeta de instalación. No hacen falta permisos de administrador.
4. Se crean accesos directos en el **escritorio** y en el **menú Inicio**. ¡Listo! 🎉

| | |
|---|---|
| 👥 **¿Para compañeros?** | Pásales el `.exe`. Cada instalación empieza vacía y es independiente. |
| 🔄 **¿Actualizar?** | Ejecuta el nuevo instalador encima. Tus datos **se conservan**. |
| 💾 **¿Dónde están mis datos?** | Windows: `%APPDATA%\Gestor de Horas\gestor-horas.sqlite` · Linux: `~/.config/Gestor de Horas/gestor-horas.sqlite`. No se borran al desinstalar. |

### 🐧 Linux

**Ubuntu, Debian y derivadas (recomendado):**

```bash
sudo apt install ./AnyTime-x.y.z-amd64.deb
```

Aparece en el menú de aplicaciones como **AnyTime** y se actualiza instalando el `.deb` nuevo encima.

**Cualquier distribución (AppImage, sin instalar nada):**

```bash
chmod +x AnyTime-x.y.z-x86_64.AppImage
./AnyTime-x.y.z-x86_64.AppImage
```

<details>
<summary><b>Notas para Linux</b></summary>
<br />

- **Todas las funciones son las mismas que en Windows**: reloj flotante siempre visible, arrastrable y que deja pasar los clics en sus esquinas, recordatorios con sonido y animación, bandeja del sistema, temas, estadísticas, copias de seguridad, etc.
- **Reloj flotante en Wayland** (Ubuntu 22.04+, Fedora…): Wayland no deja a las aplicaciones colocar ventanas ni mantenerlas encima, así que la app usa automáticamente **XWayland**, que ya viene con GNOME, KDE y el resto de escritorios. No tienes que hacer nada.
- **Bandeja del sistema en GNOME**: Ubuntu la trae activada. En Fedora u otros GNOME «puros», instala la extensión *AppIndicator and KStatusNotifierItem Support*. Sin la extensión, la app funciona igual y el reloj flotante sigue siendo el acceso rápido.
- **Iniciar al abrir la sesión** crea `~/.config/autostart/gestor-horas.desktop`, el estándar que respetan GNOME, KDE, XFCE, Cinnamon y MATE. Si usas AppImage, no lo muevas de carpeta después de activarlo.
- **AppImage en Ubuntu 23.10 o posterior**: el sistema restringe el sandbox de Chromium, y la app lo detecta y se adapta sola para poder arrancar. Si prefieres mantener el sandbox completo, usa el `.deb`, que instala su perfil de AppArmor.
- Si el AppImage no arranca por falta de FUSE (`libfuse2`), instálalo con `sudo apt install libfuse2t64` o ejecútalo con `--appimage-extract-and-run`.

</details>

## 📖 Guía de uso

<details open>
<summary><b>🚀 Primer arranque</b></summary>
<br />

La app te pide tu nombre una sola vez y lo recuerda. Puedes cambiarlo o añadir más usuarios en **Configuración** o desde el selector de la pantalla de imputación. Después crea tus proyectos en **Proyectos** y ya puedes imputar.

</details>

<details>
<summary><b>⏱️ Imputar horas</b></summary>
<br />

| Campo | Cómo funciona |
|---|---|
| 👤 **Usuario** | Se recuerda automáticamente. |
| 📅 **Fecha** | Hoy por defecto. Con ◀ ▶ vas a otros días y **Hoy** te devuelve al actual. |
| ⏱️ **Horas** | Tramos de 0,25 h. Atajos 0,25 · 0,50 · 1 · 2 · 4 y **Resto**. |
| 📁 **Proyecto** | Solo proyectos activos; se muestra su nombre. |
| 🏷️ **Tipo** | 🔴 Incidencia · 🔵 Desarrollo · 🟣 Mantenimiento (obligatorio). |
| 📝 **Descripción** | Opcional, hasta 500 caracteres. |

Tras guardar se conservan el proyecto y el tipo, para que imputar varias tareas seguidas sea aún más rápido. En **Imputaciones del día** duplicas 📄, editas ✏️ o eliminas 🗑️ cualquier registro.

</details>

<details>
<summary><b>📋 Tareas repetitivas: duplicar y repetir</b></summary>
<br />

- **Duplicar** 📄 (en la lista del día o en el histórico) copia la tarea en el formulario como un **registro nuevo**: horas, proyecto, tipo y descripción. Cambia lo que necesites, por ejemplo el proyecto, y guarda.
- **Repetir última tarea** recupera la última imputación que hiciste.
- Desde el histórico, la copia se abre en la fecha de **hoy**. Si el proyecto original está inactivo, te pide que elijas otro.
- Si la tarea copiada dura más de lo que te queda del día, las horas se ajustan solas a lo disponible.

</details>

<details>
<summary><b>🌴 Vacaciones y 🩺 baja laboral</b></summary>
<br />

1. En **Proyectos**, pulsa **Configurar** en *Proyecto especial de Vacaciones* y en *Baja laboral*. Solo puede haber uno de cada tipo.
2. En **Imputar horas**, pulsa **Registrar ausencia**, elige Vacaciones o Baja e indica el periodo.
3. Cada día laborable se completa con lo que le falte. Si ya tenía horas, solo se añade el resto, y los días completos se respetan. Desactiva «Jornada completa» para registrar medias jornadas.
4. También puedes elegir el proyecto de vacaciones o de baja en el formulario normal: el tipo se fija como **Ausencia**.

Los días laborables (L-V por defecto) se configuran en **Configuración → Jornada**, y en los no laborables no hay recordatorios.

</details>

<details>
<summary><b>📈 Estadísticas</b></summary>
<br />

En **Histórico → Estadísticas**, con los mismos filtros que la tabla:

| Dato | Qué te dice |
|---|---|
| ⏳ Horas imputadas | Total del periodo, separando trabajo y ausencias |
| 📅 Jornada esperada | Días laborables × jornada: lo que deberías imputar en el periodo |
| 🎯 Cobertura | % de la jornada cubierta en los días laborables **ya transcurridos** |
| 📊 Horas por proyecto | Horas, **% de dedicación** y número de registros de cada proyecto |
| 🧩 Por tipo | Reparto entre desarrollo, incidencias, mantenimiento y ausencias |
| 📉 Evolución diaria | Barras por día con la línea de la jornada |
| ⚠️ Días por completar | Días laborables con horas pendientes, con botón **Imputar** |

</details>

<details>
<summary><b>🎨 Temas</b></summary>
<br />

En **Configuración → Apariencia** eliges **Claro**, **Oscuro** o **Sistema** (sigue a Windows) y el color de acento. El botón 🌗 del menú lateral alterna entre claro y oscuro. El reloj flotante también adopta el tema.

</details>

<details>
<summary><b>🕐 Reloj flotante y recordatorios</b></summary>
<br />

- **«Minimizar a reloj flotante»** oculta la ventana y deja el reloj sobre el escritorio.
- El anillo es azul mientras avanzas y se vuelve verde cuando completas la jornada.
- En cada aviso el reloj se agita y suena, y aparece un punto 🟠 que se queda hasta que lo pulsas.
- Los avisos funcionan **aunque la ventana esté oculta o minimizada**, y siguen tras suspender el equipo.
- Si minimizas o cierras la ventana, la app sigue en la **bandeja del sistema** junto al reloj de Windows.

</details>

<details>
<summary><b>🗂️ Histórico y exportación</b></summary>
<br />

- Columnas: Fecha · Usuario · Proyecto · Código · Tipo · Horas · Descripción.
- **Horas por código**: total de cada código de proyecto sobre lo filtrado, con desglose por nombre cuando varios proyectos comparten código. Se puede plegar.
- Para ordenar, pulsa la cabecera de Fecha, Usuario, Proyecto u Horas.
- Filtros por texto, usuario, proyecto, tipo y rango de fechas, con el **total** siempre visible.
- **Excel (.xlsx)** sale con fechas y horas numéricas, autofiltro, fila de total y una hoja «Por código». **CSV** usa `;` y coma decimal, y se abre directo en Excel en español.
- Paginación de 50 filas para ir fluido con miles de registros.

</details>

<details>
<summary><b>💾 Copias de seguridad y cambio de ordenador</b></summary>
<br />

- **Automática**: una copia al día, que conserva las 10 últimas, en `%APPDATA%\Gestor de Horas\copias-seguridad`.
- **Exportar** guarda un `.sqlite` con todos tus datos.
- **Importar** restaura una copia. Antes guarda automáticamente lo que tenías, por si acaso.

**Cambiar de PC:** exporta en el equipo antiguo, instala la app en el nuevo e importa la copia. ✅

</details>

<details>
<summary><b>⚙️ Configuración disponible</b></summary>
<br />

Apariencia (tema y color) · usuario · días laborables · jornada máxima diaria (8,25 h por defecto) · intervalo de avisos · sonido y volumen · animación · posición del reloj · iniciar con Windows (arranca directamente como reloj) · bandeja del sistema · copias de seguridad · restaurar valores predeterminados.

</details>

### 📏 Reglas de negocio

| # | Regla |
|:-:|---|
| 1 | Mínimo **0,25 h** (15 min) por imputación y siempre **múltiplos de 15 min**. |
| 2 | Nunca se supera la **jornada máxima** (configurable) por usuario y día; la app te dice cuánto te queda. |
| 3 | Al **editar**, se descuenta el valor anterior del propio registro. |
| 4 | Los proyectos **inactivos** no se pueden elegir, pero se conservan en el histórico. |
| 5 | Los proyectos con imputaciones **no se borran**: se desactivan. |
| 6 | Se bloquea el **doble guardado accidental** de un registro idéntico. |
| 7 | Fechas guardadas en `AAAA-MM-DD` y mostradas en `DD/MM/AAAA`. |
| 8 | Solo hay **un** proyecto de Vacaciones y **uno** de Baja. Sus imputaciones son siempre de tipo «Ausencia». |
| 9 | Las ausencias por periodo solo se registran en **días laborables** y nunca superan la jornada. |
| 10 | No se puede cambiar el tipo de un proyecto que ya tiene imputaciones. |
| 11 | Solo hay **un** proyecto de tareas comunes. Sus horas se guardan una vez y **nunca** se reparten en la base de datos, solo en la vista de estadísticas. |

> [!NOTE]
> Las horas se guardan internamente como **minutos enteros**, así que nunca hay errores de redondeo decimal (0,1 + 0,2 ≠ 0,3).

## 🛠️ Desarrollo

```bash
npm install     # 📦 instala dependencias (requiere Node.js 20+)
npm run dev     # 🔥 modo desarrollo (F12 abre DevTools)
npm test        # 🧪 79 pruebas unitarias y de integración (Vitest)
npm run build   # 🏗️ compila la interfaz y el proceso principal
npm run dist        # 📦 instalador de Windows (.exe)
npm run dist:linux  # 🐧 paquetes de Linux (.AppImage y .deb)
npm run dist:all    # 📦 todo a la vez
```

<details>
<summary><b>🧪 Pruebas end-to-end</b></summary>
<br />

`tests/e2e/run.mjs` arranca la **aplicación Electron real** y recorre 24 escenarios: primer uso, proyectos, imputación, límites, edición, histórico, configuración, reloj flotante, **recordatorio real por temporizador con la ventana oculta**, arrastre, restauración, bandeja, persistencia tras reiniciar, proyectos especiales, vacaciones por periodo, duplicar y repetir tareas, estadísticas, **tareas comunes con reparto** (comprobando que el total cuadra) y modo noche.

```bash
npm run build
node tests/e2e/run.mjs                    # Windows / macOS
xvfb-run -a sh tests/e2e/xvfb-run.sh      # Linux sin pantalla

# Contra la app ya instalada o empaquetada (no el código fuente):
E2E_EXECUTABLE="/opt/AnyTime/gestor-horas" xvfb-run -a sh tests/e2e/xvfb-run.sh
APPIMAGE_EXTRACT_AND_RUN=1 E2E_EXECUTABLE="$PWD/release/AnyTime-x.y.z-x86_64.AppImage" xvfb-run -a sh tests/e2e/xvfb-run.sh
```

En Linux, con `xdotool` instalado, se añaden dos escenarios más:
- **clics reales de X11** sobre el reloj flotante, que comprueban que las esquinas dejan pasar el clic y el centro abre la app;
- el **inicio automático** al abrir la sesión.

Las capturas de este README se generan con datos ficticios mediante `node scripts/screenshots.mjs`.

</details>

<details>
<summary><b>🚢 Publicar una nueva versión</b></summary>
<br />

1. Sube la versión en `package.json`, por ejemplo `"version": "1.1.0"`.
2. Ejecuta `npm test` y comprueba que todo está ✅.
3. Ejecuta `npm run dist:all`, o `npm run dist` / `npm run dist:linux` por separado. Desde Linux, el instalador de Windows necesita Wine para incrustar el icono; desde Windows, los paquetes de Linux se generan mejor en Linux o WSL.
4. Reparte el instalador de cada sistema. Si se instala encima de la versión anterior, los datos se conservan.

**¿Cambios en la base de datos?** Añade una entrada nueva al final de `MIGRATIONS` en `electron/db.ts` (nunca edites una existente). Se aplica sola al arrancar y al importar copias antiguas.

</details>

## 🏗️ Arquitectura

```mermaid
flowchart LR
    subgraph Renderer["🖥️ Interfaz (React + Tailwind)"]
        UI["Imputar · Histórico<br/>Proyectos · Configuración"]
        FC["🕐 Reloj flotante<br/>(ventana independiente)"]
    end
    subgraph Main["⚙️ Proceso principal (Electron)"]
        IPC["IPC seguro<br/>contextIsolation + sandbox"]
        REPO["Reglas de negocio<br/>+ validación"]
        REM["⏰ Planificador<br/>de recordatorios"]
        TRAY["Bandeja · Autoinicio"]
    end
    DB[("💾 SQLite<br/>%APPDATA%")]
    BK[("🗄️ Copias<br/>diarias")]

    UI <-->|window.api| IPC
    FC <-->|window.api| IPC
    IPC --> REPO --> DB
    REM -->|aviso| FC
    DB -.-> BK
```

```
electron/        ⚙️  Proceso principal: ventanas, reloj, bandeja, IPC, SQLite, reglas, avisos, copias
shared/          🤝  Tipos, reglas y validaciones comunes a interfaz y backend
src/             🎨  Interfaz React: páginas, componentes y la ventana del reloj flotante
tests/           🧪  Vitest (unitarias/integración) + E2E con Playwright sobre Electron
scripts/         🔧  Compilación, modo desarrollo, iconos y capturas
build/           📦  Iconos e instalador
docs/            📸  Capturas del README
```

<details>
<summary><b>💡 Decisiones técnicas</b></summary>
<br />

- **sql.js (SQLite en WebAssembly)** en lugar de un módulo nativo. No hay que compilar nada para cada versión de Windows o Electron, y el instalador funciona en cualquier PC. Cada cambio se escribe a disco de forma **atómica** (fichero temporal y renombrado, con reintentos), así que un cierre inesperado nunca corrompe los datos.
- **Seguridad**: `contextIsolation` y `sandbox` activados, `nodeIntegration` desactivado, CSP estricta, navegación bloqueada y verificación del origen de cada llamada IPC.
- **Recordatorios en el proceso principal**, que revisa como mucho cada minuto. Así funcionan con la interfaz oculta y se recuperan tras suspender el equipo.
- **Sonido sintetizado con Web Audio**: no hay ficheros de audio y respeta el volumen configurado.
- **Errores registrados** en `%APPDATA%\Gestor de Horas\logs\app.log`, con rotación al llegar a 1 MB.

</details>

---

<div align="center">

Hecho con ☕ y ⏱️ para dejar de pelearse con el registro de horas.

<sub>Uso interno · Funciona sin conexión · Tus datos nunca salen de tu ordenador</sub>

</div>
