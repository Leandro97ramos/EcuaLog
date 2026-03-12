package com.icube.backend.infrastructure.adapters.out.persistence.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "configuracion_det")
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ConfiguracionDetEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "configuracion_det_id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "padre_configuracion_det_id")
    private ConfiguracionDetEntity padre;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "configuracion_cab_id")
    private ConfiguracionCabEntity configuracionCab;

    @Column(nullable = false, unique = true, length = 100)
    private String codigo;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(length = 5000)
    private String parametro;

    private Integer orden;

    @Column(length = 50)
    private String estado;

    private boolean activo;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "padre", fetch = FetchType.LAZY)
    private List<ConfiguracionDetEntity> hijos;
}
