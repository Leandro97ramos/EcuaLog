package com.icube.backend.infrastructure.adapters.out.persistence;

import com.icube.backend.domain.model.AuditLog;
import com.icube.backend.domain.port.out.AuditLogRepository;
import com.icube.backend.infrastructure.adapters.out.persistence.entity.AuditLogEntity;
import com.icube.backend.infrastructure.adapters.out.persistence.repository.AuditLogJpaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AuditLogRepositoryAdapter implements AuditLogRepository {

    private final AuditLogJpaRepository jpaRepository;

    @Override
    public AuditLog save(AuditLog log) {
        return toDomain(jpaRepository.save(toEntity(log)));
    }

    @Override
    public Page<AuditLog> findAll(Pageable pageable) {
        return jpaRepository.findAll(pageable).map(this::toDomain);
    }

    @Override
    public Page<AuditLog> findByUserId(Long userId, Pageable pageable) {
        return jpaRepository.findAllByUserId(userId, pageable).map(this::toDomain);
    }

    @Override
    public Page<AuditLog> findByAffectedTable(String table, Pageable pageable) {
        return jpaRepository.findAllByAffectedTable(table, pageable).map(this::toDomain);
    }

    private AuditLog toDomain(AuditLogEntity e) {
        return AuditLog.builder()
                .id(e.getId())
                .userId(e.getUserId())
                .action(e.getAction())
                .affectedTable(e.getAffectedTable())
                .affectedRecordId(e.getAffectedRecordId())
                .oldValue(e.getOldValue())
                .newValue(e.getNewValue())
                .ipAddress(e.getIpAddress())
                .createdAt(e.getCreatedAt())
                .build();
    }

    private AuditLogEntity toEntity(AuditLog log) {
        return AuditLogEntity.builder()
                .id(log.getId())
                .userId(log.getUserId())
                .action(log.getAction())
                .affectedTable(log.getAffectedTable())
                .affectedRecordId(log.getAffectedRecordId())
                .oldValue(log.getOldValue())
                .newValue(log.getNewValue())
                .ipAddress(log.getIpAddress())
                .build();
    }
}
