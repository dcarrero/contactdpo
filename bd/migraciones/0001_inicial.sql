-- Base privada de ContactDPO. SQL común a Cloudflare D1 y al SQLite de Node.
-- Aquí no se guarda nunca nada de quien visita la web ni de quien escribe a un DPD.

-- Lo que publica cada fuente. «datos» es la ficha completa en JSON; las demás columnas sirven para buscar.
CREATE TABLE brechas (
  id TEXT PRIMARY KEY,
  fuente TEXT NOT NULL,
  clave TEXT NOT NULL,
  entidad TEXT NOT NULL,
  dominio TEXT,
  pais TEXT,
  fecha TEXT NOT NULL,
  datos TEXT NOT NULL,
  alta TEXT NOT NULL,
  actualizada TEXT NOT NULL,
  -- Fecha en que dejó de estar en su fuente; deja de publicarse, pero no se borra.
  retirada TEXT
);
CREATE INDEX brechas_fuente ON brechas (fuente, fecha);

-- Cambios nuestros sobre una ficha. Van aparte para que la importación no los pise.
-- «valor» es JSON: '"Texto"', 'null', 'true'. El campo «oculta» con valor 'true' quita la ficha de la web.
CREATE TABLE correcciones (
  brecha_id TEXT NOT NULL,
  campo TEXT NOT NULL,
  valor TEXT NOT NULL CHECK (json_valid(valor)),
  motivo TEXT NOT NULL,
  fecha TEXT NOT NULL DEFAULT (date('now')),
  PRIMARY KEY (brecha_id, campo)
);

CREATE TABLE ico (
  id TEXT PRIMARY KEY,
  entidad TEXT NOT NULL,
  fecha TEXT NOT NULL,
  datos TEXT NOT NULL,
  alta TEXT NOT NULL,
  actualizada TEXT NOT NULL,
  retirada TEXT
);

-- Directorio de correos de DPD. Solo se publican los «comprobado»; las notas nunca salen de aquí.
CREATE TABLE dpd (
  id INTEGER PRIMARY KEY,
  entidad TEXT NOT NULL,
  pais TEXT,
  correo TEXT NOT NULL CHECK (correo LIKE '%_@_%._%'),
  -- Página de la propia entidad donde se ha visto el correo, y cuándo.
  fuente TEXT CHECK (fuente LIKE 'http%'),
  revisado TEXT,
  estado TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'comprobado', 'no-valido')),
  -- Enlace con las brechas: id de empresa en brechas.es, Name en Have I Been Pwned o dominio.
  brechas_es TEXT,
  hibp TEXT,
  dominio TEXT,
  notas TEXT,
  CHECK (estado <> 'comprobado' OR (fuente IS NOT NULL AND revisado IS NOT NULL)),
  UNIQUE (entidad, correo)
);

-- Autoridades de control. «id» es el país (ES) o el país y la región (ES-AN).
CREATE TABLE autoridades (
  id TEXT PRIMARY KEY,
  pais TEXT NOT NULL,
  ambito TEXT NOT NULL DEFAULT 'pais' CHECK (ambito IN ('pais', 'region')),
  nombre TEXT NOT NULL,
  siglas TEXT NOT NULL DEFAULT '',
  web TEXT NOT NULL,
  reclamar TEXT NOT NULL,
  reclamar_en TEXT,
  idiomas TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(idiomas)),
  aviso TEXT CHECK (aviso IN ('suspendida', 'lander')),
  lista_lander TEXT,
  revisada TEXT,
  notas TEXT
);

-- Tipos de mensaje que ofrece el formulario, por tema. El texto de cada carta está en src/i18n.
CREATE TABLE tipos_mensaje (
  tipo TEXT PRIMARY KEY,
  tema TEXT NOT NULL,
  orden INTEGER NOT NULL,
  activo INTEGER NOT NULL DEFAULT 1 CHECK (activo IN (0, 1))
);
INSERT INTO tipos_mensaje (tipo, tema, orden) VALUES
  ('brecha', 'brechas', 1),
  ('acceso', 'derechos', 2),
  ('supresion', 'derechos', 3),
  ('recordatorio', 'seguimiento', 4),
  ('autoridad', 'seguimiento', 5);
