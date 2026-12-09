# Winter Arc Hábitos

![logo](logo.png)

App de hábitos con rachas, estadísticas, calendario, tareas y regaños del Modo GOAT
que llegan a la barra de notificaciones del celular, aunque la app esté cerrada.

## 1. Subir y publicar
1. Sube TODO el contenido de esta carpeta al repo (incluida la carpeta `.github`).
2. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
3. Queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## 2. Instalar en el celular
Abre el link en Chrome → ⋮ → "Instalar app".

## 3. Activar los regaños en la barra de notificaciones
1. En la app instalada: Ajustes → Modo regaño → "Activar notificaciones en este celular" → acepta el permiso.
2. Toca "Copiar código para GitHub".
3. En el repo: Settings → Secrets and variables → Actions → New repository secret. Crea estos 3:
   - `PUSH_SUBSCRIPTION` → pega el código que copiaste.
   - `VAPID_PUBLIC` → la llave pública (te la dio Claude).
   - `VAPID_PRIVATE` → la llave privada (te la dio Claude). NUNCA la subas como archivo.
4. Pestaña Actions → "Regaños Winter Arc" → Run workflow. Te debe llegar un regaño.

Desde ahí llegan solos a las 8 a.m., 2 p.m. y 8 p.m. (hora Colombia). Para cambiar las horas,
edita `.github/workflows/regano.yml` (GitHub usa hora UTC: suma 5 horas a la hora de Colombia).

El regaño se arma en tu celular con tus datos: te nombra el hábito que te falta. Si ya cumpliste todo, te reconoce el día.

## Notas
- GitHub puede retrasar los envíos programados de 5 a 30 minutos.
- Si el repo pasa 60 días sin cambios, GitHub pausa los envíos: entra a Actions y reactívalo.
- Si reinstalas la app o borras datos de Chrome, repite el paso 3 (nuevo código para PUSH_SUBSCRIPTION).
- Ahorro de batería agresivo (Xiaomi, Samsung) puede bloquear avisos: pon Chrome sin restricciones de batería.

## Pasar tus datos de la versión vieja
Versión vieja: Ajustes → Exportar → Copiar. App instalada: Ajustes → Importar → pegar.
