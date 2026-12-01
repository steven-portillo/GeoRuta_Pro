-- Migración: tabla de reseñas de entrega de pedidos (separada de reseñas de productos)
CREATE TABLE IF NOT EXISTS resenas_entrega (
  id_resena_entrega INT AUTO_INCREMENT PRIMARY KEY,
  id_pedido INT NOT NULL,
  id_cliente INT NOT NULL,
  id_empresa INT NOT NULL,
  id_proveedor INT NULL,
  calificacion TINYINT NOT NULL,
  puntualidad TINYINT NULL,
  trato TINYINT NULL,
  comentario TEXT NULL,
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  UNIQUE KEY uq_resena_entrega_pedido (id_pedido),
  KEY idx_re_cliente_activo (id_cliente, activo),
  KEY idx_re_proveedor (id_proveedor),
  CONSTRAINT fk_re_pedido FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido),
  CONSTRAINT fk_re_cliente FOREIGN KEY (id_cliente) REFERENCES usuarios(id_usuario),
  CONSTRAINT fk_re_empresa FOREIGN KEY (id_empresa) REFERENCES empresas(id_empresa),
  CONSTRAINT fk_re_proveedor FOREIGN KEY (id_proveedor) REFERENCES usuarios(id_usuario)
);
