-- Asegura la columna opcional de teléfono en la tabla empresas.
-- (Nota: usuarios.telefono ya existe en el esquema base.)

ALTER TABLE empresas
  ADD COLUMN IF NOT EXISTS telefono VARCHAR(25) NULL AFTER descripcion;
