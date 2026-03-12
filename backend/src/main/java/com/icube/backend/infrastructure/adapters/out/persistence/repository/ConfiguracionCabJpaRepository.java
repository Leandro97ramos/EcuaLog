package com.icube.backend.infrastructure.adapters.out.persistence.repository;

import com.icube.backend.infrastructure.adapters.out.persistence.entity.ConfiguracionCabEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConfiguracionCabJpaRepository extends JpaRepository<ConfiguracionCabEntity, Long> {

    Optional<ConfiguracionCabEntity> findByCodigo(String codigo);

    List<ConfiguracionCabEntity> findAllByActivo(boolean activo);

    List<ConfiguracionCabEntity> findAllByConfiguracionTipoId(Long tipoId);
}
