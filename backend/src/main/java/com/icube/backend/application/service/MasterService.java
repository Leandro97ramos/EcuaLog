package com.icube.backend.application.service;

import com.icube.backend.domain.model.MasterType;
import com.icube.backend.domain.model.MasterValue;
import com.icube.backend.domain.port.in.MasterTypeUseCase;
import com.icube.backend.domain.port.out.MasterTypeRepository;
import com.icube.backend.domain.port.out.MasterValueRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class MasterService implements MasterTypeUseCase {

    private final MasterTypeRepository typeRepository;
    private final MasterValueRepository valueRepository;

    @Override
    public MasterType createType(MasterType type) {
        if (typeRepository.existsByCode(type.getCode())) {
            throw new IllegalArgumentException("Código de tipo maestro ya existe: " + type.getCode());
        }
        type.setActive(true);
        return typeRepository.save(type);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<MasterType> findTypeById(Long id) {
        return typeRepository.findById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MasterType> findAllTypes() {
        return typeRepository.findAll();
    }

    @Override
    public MasterType updateType(Long id, MasterType type) {
        MasterType existing = typeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Tipo maestro no encontrado: " + id));
        existing.setName(type.getName());
        existing.setDescription(type.getDescription());
        return typeRepository.save(existing);
    }

    @Override
    public void deleteType(Long id) {
        typeRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Tipo maestro no encontrado: " + id));
        typeRepository.deleteById(id);
    }

    @Override
    public MasterValue createValue(Long typeId, MasterValue value) {
        typeRepository.findById(typeId)
                .orElseThrow(() -> new IllegalArgumentException("Tipo maestro no encontrado: " + typeId));
        value.setMasterTypeId(typeId);
        value.setActive(true);
        return valueRepository.save(value);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MasterValue> findValuesByTypeId(Long typeId) {
        return valueRepository.findAllByTypeId(typeId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MasterValue> findValuesByTypeCode(String code) {
        return valueRepository.findAllByTypeCode(code);
    }

    @Override
    public MasterValue updateValue(Long valueId, MasterValue value) {
        MasterValue existing = valueRepository.findValueById(valueId)
                .orElseThrow(() -> new IllegalArgumentException("Valor maestro no encontrado: " + valueId));
        existing.setValue(value.getValue());
        existing.setCode(value.getCode());
        existing.setExtraData(value.getExtraData());
        return valueRepository.save(existing);
    }

    @Override
    public void deleteValue(Long valueId) {
        valueRepository.findValueById(valueId)
                .orElseThrow(() -> new IllegalArgumentException("Valor maestro no encontrado: " + valueId));
        valueRepository.deleteValueById(valueId);
    }
}
