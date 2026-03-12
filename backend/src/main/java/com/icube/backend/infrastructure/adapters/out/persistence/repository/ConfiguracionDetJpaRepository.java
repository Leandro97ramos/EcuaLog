package com.icube.backend.infrastructure.adapters.out.persistence.repository;

import com.icube.backend.infrastructure.adapters.out.persistence.entity.ConfiguracionDetEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConfiguracionDetJpaRepository extends JpaRepository<ConfiguracionDetEntity, Long> {

    Optional<ConfiguracionDetEntity> findByCodigo(String codigo);

    List<ConfiguracionDetEntity> findAllByConfiguracionCabIdAndPadreIsNullOrderByOrdenAsc(Long cabId);

    List<ConfiguracionDetEntity> findAllByPadreIdOrderByOrdenAsc(Long padreId);
}
