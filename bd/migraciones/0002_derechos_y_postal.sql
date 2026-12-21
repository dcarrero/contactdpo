-- Qué es cada correo: el del DPD, o el buzón que la entidad da para ejercer derechos sin decir que sea el del DPD.
ALTER TABLE dpd ADD COLUMN tipo TEXT NOT NULL DEFAULT 'dpd' CHECK (tipo IN ('dpd', 'derechos'));

-- Entidades que solo dan una dirección postal para escribir a su DPD.
CREATE TABLE dpd_postal (
  id INTEGER PRIMARY KEY,
  entidad TEXT NOT NULL UNIQUE,
  pais TEXT,
  direccion TEXT NOT NULL,
  dominio TEXT NOT NULL,
  fuente TEXT NOT NULL CHECK (fuente LIKE 'http%'),
  revisado TEXT NOT NULL
);
