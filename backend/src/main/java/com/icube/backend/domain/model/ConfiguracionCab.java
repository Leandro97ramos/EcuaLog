package com.icube.backend.domain.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ConfiguracionCab {

    private Long id;
    private Long configuracionTipoId;
    private String configuracionTipoNombre;
    private String codigo;
    private String nombre;
    private String parametro;
    private String estado;
    private boolean activo;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
