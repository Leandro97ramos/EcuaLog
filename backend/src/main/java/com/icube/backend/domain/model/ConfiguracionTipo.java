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
public class ConfiguracionTipo {

    private Long id;
    private String codigo;
    private String nombre;
    private String estado;
    private boolean activo;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
