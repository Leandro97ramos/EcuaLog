package com.icube.backend.domain.port.out;

import com.icube.backend.domain.model.MasterValue;

import java.util.List;
import java.util.Optional;

public interface MasterValueRepository {

    MasterValue save(MasterValue value);

    Optional<MasterValue> findValueById(Long id);

    List<MasterValue> findAllByTypeId(Long typeId);

    List<MasterValue> findAllByTypeCode(String code);

    void deleteValueById(Long id);
}
