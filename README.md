# Ruta B · Chile

Aplicación web independiente para practicar la licencia Clase B. Incluye el [libro de CONASET de febrero de 2026](libro.pdf), 430 preguntas originales, 23 señales dibujadas en SVG y un [informe de validación](VALIDACION.md). El material se ejecuta localmente con HTML, CSS y JavaScript. No usa cuentas, servidores de datos, publicidad, seguimiento ni bibliotecas externas.

## Cómo comenzar

1. Para una primera licencia, entra en **Estudiar**, empieza en el capítulo 1 y practica en tandas cortas. Puedes leer la página de origen desde cada corrección. Algunos visores de PDF abren el libro al principio. En ese caso usa el número indicado.
2. En **Errores**, practica las que fallaste o dejaste en blanco. Una respuesta correcta elimina esa pregunta de los pendientes. Los intentos anteriores se conservan en los porcentajes.
3. En **Inicio**, haz un simulacro. Dispones de 45 minutos, 35 preguntas y 38 puntos. Tres preguntas valen dos puntos y se aprueba desde 33. Puedes saltar preguntas, volver con el contador de respondidas y cambiar respuestas. La corrección aparece al entregar o agotarse el tiempo.
4. Al salir, el reloj sigue avanzando. Si cierras el navegador, el resultado se calcula al volver si el plazo ya terminó. Se admite una sesión activa a la vez.
5. **Progreso** muestra los puntajes y el porcentaje de respuestas correctas por capítulo, sin ponderar las dobles. Cada bloque de respuestas cuenta para las estadísticas. Se guarda en localStorage y no se sincroniza entre dispositivos, perfiles, instalaciones o dominios. Evita el modo privado y borrar datos del sitio.

## Publicar solamente con el celular

Usa el paquete **Ruta-B-celular.zip**, que reúne el mismo banco y código en seis archivos sin subcarpetas. Elige un solo método de publicación para el mismo repositorio.

1. Descarga el ZIP al teléfono y descomprímelo desde Archivos. Ábrelo hasta ver index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png y libro.pdf.
2. En Safari o Chrome inicia sesión como **anibalmonasterio85** en [GitHub](https://github.com/new). Crea un repositorio público llamado **clase-b**, con un README inicial en la rama main. Si falta algún control, pide la versión de escritorio del sitio.
3. En la raíz del repositorio elige **Add file → Upload files → Choose your files**. Selecciona los seis archivos extraídos. Deben quedar junto al README. Confirma en **Commit changes** para main. No subas el ZIP cerrado.
4. Abre **Settings → Pages**. En **Build and deployment**, elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y **Save**.
5. Espera a que GitHub indique que terminó la publicación. La dirección prevista es [anibalmonasterio85.github.io/clase-b](https://anibalmonasterio85.github.io/clase-b/).

Consulta las guías de GitHub para [cargar archivos](https://docs.github.com/es/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) y [elegir el origen de publicación](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Instalar y usar sin conexión

Abre la dirección de GitHub Pages con internet. En [Android con Chrome](https://support.google.com/chrome/answer/9658361?hl=es-419&co=GENIE.Platform%3DAndroid) abre el menú y busca Instalar o Agregar a pantalla principal. En [iPhone con Safari](https://support.apple.com/es-es/guide/iphone/iphea86e5236/27/ios/27) usa Compartir, Añadir a pantalla de inicio y Abrir como app web, si aparece.

Abre desde el icono con conexión la primera vez. En el botón **?** espera «Listo para estudiar sin conexión». Prueba luego en modo avión. El navegador puede liberar la caché si falta espacio. Si ocurre, vuelve a abrir con conexión. La web y el libro se guardan en caché. Los enlaces externos de las fuentes requieren internet.

## Publicar desde Windows con PowerShell

Esta alternativa usa el proyecto completo con banco separado por capítulo. Crea un repositorio público nuevo. No la ejecutes si ya publicaste desde el celular. Instala las herramientas que falten.

```powershell
winget install --id GitHub.cli -e
winget install --id Git.Git -e
```

Abre otra ventana de PowerShell en la carpeta que contiene **Publicar.ps1** y la carpeta **clase-b**. Inicia sesión con la cuenta indicada y ejecuta el script incluido, o usa los comandos manuales del apartado siguiente.

```powershell
gh auth login --hostname github.com --git-protocol https --web
.\Publicar.ps1
```

### Comandos manuales equivalentes para un repositorio nuevo

Tras iniciar sesión con el comando anterior, verifica que el primer comando devuelva anibalmonasterio85. Ejecuta una línea a la vez y detente si alguna falla.

```powershell
gh api user --jq .login
Set-Location .\clase-b
gh auth setup-git --hostname github.com
git init -b main
git add -- .nojekyll README.md VALIDACION.md index.html style.css app.js motor.js senales.js ruta.svg icon.svg icon-192.png icon-512.png manifest.webmanifest sw.js libro.pdf banco validar.cjs
git -c user.name=anibalmonasterio85 -c user.email=anibalmonasterio85@users.noreply.github.com commit -m "Publicar Ruta B"
gh repo create anibalmonasterio85/clase-b --public --source=. --remote=origin --push
gh api --method POST repos/anibalmonasterio85/clase-b/pages -f "source[branch]=main" -f "source[path]=/"
gh api repos/anibalmonasterio85/clase-b/pages --jq .html_url
```

Referencia oficial de [GitHub CLI](https://docs.github.com/en/github-cli/github-cli/quickstart), [publicación de código local](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github) y [API de Pages](https://docs.github.com/en/rest/pages/pages).

### Reanudar o actualizar

Si la creación se interrumpió, revisa en la carpeta clase-b el resultado de `git status`, `git remote -v` y la existencia del repositorio en GitHub. Reanuda en el primer paso pendiente. Si solo faltó activar Pages, usa Settings → Pages como se explica arriba. No fuerces una subida sobre otro proyecto.

En futuras versiones cambia la versión de CACHE en sw.js antes de subir los cambios. Para actualizar desde un clon con la rama main ya publicada usa `git add -u`, agrega explícitamente los archivos nuevos, comprueba `git diff --cached --stat`, ejecuta `git commit -m "Actualizar Ruta B"` y después `git push origin main`. Cierra todas las pestañas de la versión anterior y vuelve a abrir la web.

## Probar y mantener

Para practicar en este equipo abre index.html. Para probar la PWA, sirve la carpeta con `python -m http.server 8080 --bind 127.0.0.1` y abre http://127.0.0.1:8080/. El registro del service worker requiere HTTPS o localhost. No se activa abriendo un archivo suelto.

Los archivos banco/01.js a banco/09.js corresponden a los capítulos. Los archivos 10.js y 11.js agrupan las señales y el trámite. Cada registro indica capítulo, página, tipo, enunciado, alternativas, índice correcto desde cero, explicación, elegibilidad para puntaje doble y señal opcional. El valor doble indica elegibilidad. Solo tres preguntas seleccionadas reciben ese puntaje. El orden guardado se mezcla otra vez al iniciar una sesión.

Con Node.js puedes repetir la validación mediante `node validar.cjs`. No se necesita Node para estudiar ni para publicar.
