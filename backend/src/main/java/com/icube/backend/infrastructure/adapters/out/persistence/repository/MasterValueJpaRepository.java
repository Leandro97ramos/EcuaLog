package com.icube.backend.infrastructure.adapters.out.persistence.repository;

import com.icube.backend.infrastructure.adapters.out.persistence.entity.MasterValueEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MasterValueJpaRepository extends JpaRepository<MasterValueEntity, Long> {

    List<MasterValueEntity> findAllByMasterTypeIdAndIsActive(Long masterTypeId, boolean isActive);

    List<MasterValueEntity> findAllByMasterTypeCode(String code);
}
