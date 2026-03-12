package com.icube.backend.infrastructure.adapters.out.persistence.repository;

import com.icube.backend.infrastructure.adapters.out.persistence.entity.MasterTypeEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MasterTypeJpaRepository extends JpaRepository<MasterTypeEntity, Long> {

    Optional<MasterTypeEntity> findByCode(String code);

    List<MasterTypeEntity> findAllByIsActive(boolean isActive);

    boolean existsByCode(String code);
}
