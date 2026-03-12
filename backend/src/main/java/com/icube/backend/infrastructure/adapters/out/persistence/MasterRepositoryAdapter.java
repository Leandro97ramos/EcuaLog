package com.icube.backend.infrastructure.adapters.out.persistence;

import com.icube.backend.domain.model.MasterType;
import com.icube.backend.domain.model.MasterValue;
import com.icube.backend.domain.port.out.MasterTypeRepository;
import com.icube.backend.domain.port.out.MasterValueRepository;
import com.icube.backend.infrastructure.adapters.out.persistence.entity.MasterTypeEntity;
import com.icube.backend.infrastructure.adapters.out.persistence.entity.MasterValueEntity;
import com.icube.backend.infrastructure.adapters.out.persistence.repository.MasterTypeJpaRepository;
import com.icube.backend.infrastructure.adapters.out.persistence.repository.MasterValueJpaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class MasterRepositoryAdapter implements MasterTypeRepository, MasterValueRepository {

    private final MasterTypeJpaRepository typeRepo;
    private final MasterValueJpaRepository valueRepo;

    // ---- MasterTypeRepository ----

    @Override
    public MasterType save(MasterType masterType) {
        return typeToModel(typeRepo.save(typeToEntity(masterType)));
    }

    @Override
    public Optional<MasterType> findById(Long id) {
        return typeRepo.findById(id).map(this::typeToModel);
    }

    @Override
    public Optional<MasterType> findByCode(String code) {
        return typeRepo.findByCode(code).map(this::typeToModel);
    }

    @Override
    public List<MasterType> findAll() {
        return typeRepo.findAll().stream().map(this::typeToModel).collect(Collectors.toList());
    }

    @Override
    public List<MasterType> findAllActive() {
        return typeRepo.findAllByIsActive(true).stream().map(this::typeToModel).collect(Collectors.toList());
    }

    @Override
    public void deleteById(Long id) {
        typeRepo.deleteById(id);
    }

    @Override
    public boolean existsByCode(String code) {
        return typeRepo.existsByCode(code);
    }

    // ---- MasterValueRepository ----

    @Override
    public MasterValue save(MasterValue value) {
        return valueToModel(valueRepo.save(valueToEntity(value)));
    }

    @Override
    public Optional<MasterValue> findValueById(Long id) {
        return valueRepo.findById(id).map(this::valueToModel);
    }

    @Override
    public List<MasterValue> findAllByTypeId(Long typeId) {
        return valueRepo.findAllByMasterTypeIdAndIsActive(typeId, true).stream()
                .map(this::valueToModel).collect(Collectors.toList());
    }

    @Override
    public List<MasterValue> findAllByTypeCode(String code) {
        return valueRepo.findAllByMasterTypeCode(code).stream()
                .map(this::valueToModel).collect(Collectors.toList());
    }

    @Override
    public void deleteValueById(Long id) {
        valueRepo.deleteById(id);
    }

    // ---- Mappers ----

    private MasterType typeToModel(MasterTypeEntity e) {
        return MasterType.builder()
                .id(e.getId()).code(e.getCode()).name(e.getName())
                .description(e.getDescription()).isActive(e.isActive())
                .createdAt(e.getCreatedAt()).build();
    }

    private MasterTypeEntity typeToEntity(MasterType m) {
        return MasterTypeEntity.builder()
                .id(m.getId()).code(m.getCode()).name(m.getName())
                .description(m.getDescription()).isActive(m.isActive()).build();
    }

    private MasterValue valueToModel(MasterValueEntity e) {
        return MasterValue.builder()
                .id(e.getId())
                .masterTypeId(e.getMasterType() != null ? e.getMasterType().getId() : null)
                .masterTypeCode(e.getMasterType() != null ? e.getMasterType().getCode() : null)
                .code(e.getCode()).value(e.getValue())
                .extraData(e.getExtraData()).isActive(e.isActive())
                .createdAt(e.getCreatedAt()).updatedAt(e.getUpdatedAt()).build();
    }

    private MasterValueEntity valueToEntity(MasterValue v) {
        MasterTypeEntity typeRef = v.getMasterTypeId() != null
                ? MasterTypeEntity.builder().id(v.getMasterTypeId()).build() : null;
        return MasterValueEntity.builder()
                .id(v.getId()).masterType(typeRef)
                .code(v.getCode()).value(v.getValue())
                .extraData(v.getExtraData()).isActive(v.isActive()).build();
    }
}
