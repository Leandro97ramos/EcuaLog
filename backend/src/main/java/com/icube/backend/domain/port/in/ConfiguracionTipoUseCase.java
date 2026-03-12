package com.icube.backend.domain.port.in;

import com.icube.backend.domain.model.ConfiguracionTipo;

import java.util.List;
import java.util.Optional;

public interface ConfiguracionTipoUseCase {

    ConfiguracionTipo create(ConfiguracionTipo tipo);

    Optional<ConfiguracionTipo> findById(Long id);

    List<ConfiguracionTipo> findAll();

    List<ConfiguracionTipo> findAllActive();

    ConfiguracionTipo update(Long id, ConfiguracionTipo tipo);

    void delete(Long id);
}
