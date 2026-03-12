package com.icube.backend.domain.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ConfiguracionDet {

    private Long id;
    private Long padreConfiguracionDetId;
    private Long configuracionCabId;
    private String codigo;
    private String nombre;
    private String parametro;
    private Integer orden;
    private String estado;
    private boolean activo;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<ConfiguracionDet> hijos;
}
