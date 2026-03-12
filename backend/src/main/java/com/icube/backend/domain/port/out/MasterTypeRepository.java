package com.icube.backend.domain.port.out;

import com.icube.backend.domain.model.MasterType;

import java.util.List;
import java.util.Optional;

public interface MasterTypeRepository {

    MasterType save(MasterType masterType);

    Optional<MasterType> findById(Long id);

    Optional<MasterType> findByCode(String code);

    List<MasterType> findAll();

    List<MasterType> findAllActive();

    void deleteById(Long id);

    boolean existsByCode(String code);
}
