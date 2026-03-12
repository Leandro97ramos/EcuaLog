package com.icube.backend.infrastructure.adapters.out.persistence.repository;

import com.icube.backend.infrastructure.adapters.out.persistence.entity.ConfiguracionTipoEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConfiguracionTipoJpaRepository extends JpaRepository<ConfiguracionTipoEntity, Long> {

    Optional<ConfiguracionTipoEntity> findByCodigo(String codigo);

    List<ConfiguracionTipoEntity> findAllByActivo(boolean activo);

    boolean existsByCodigo(String codigo);
}
