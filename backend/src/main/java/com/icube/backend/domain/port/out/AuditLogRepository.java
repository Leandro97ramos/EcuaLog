package com.icube.backend.domain.port.out;

import com.icube.backend.domain.model.AuditLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface AuditLogRepository {

    AuditLog save(AuditLog log);

    Page<AuditLog> findAll(Pageable pageable);

    Page<AuditLog> findByUserId(Long userId, Pageable pageable);

    Page<AuditLog> findByAffectedTable(String table, Pageable pageable);
}
