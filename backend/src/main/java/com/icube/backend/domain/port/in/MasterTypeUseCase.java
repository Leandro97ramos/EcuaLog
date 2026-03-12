package com.icube.backend.domain.port.in;

import com.icube.backend.domain.model.MasterType;
import com.icube.backend.domain.model.MasterValue;

import java.util.List;
import java.util.Optional;

public interface MasterTypeUseCase {

    MasterType createType(MasterType type);

    Optional<MasterType> findTypeById(Long id);

    List<MasterType> findAllTypes();

    MasterType updateType(Long id, MasterType type);

    void deleteType(Long id);

    MasterValue createValue(Long typeId, MasterValue value);

    List<MasterValue> findValuesByTypeId(Long typeId);

    List<MasterValue> findValuesByTypeCode(String code);

    MasterValue updateValue(Long valueId, MasterValue value);

    void deleteValue(Long valueId);
}
