package com.icube.backend.application.service;

import com.icube.backend.domain.model.AuditLog;
import com.icube.backend.domain.port.out.AuditLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuditService {

    private final AuditLogRepository auditLogRepository;

    @Async
    @Transactional
    public void log(Long userId, String action, String affectedTable,
                    Long recordId, String oldValue, String newValue, String ip) {
        AuditLog log = AuditLog.builder()
                .userId(userId)
                .action(action)
                .affectedTable(affectedTable)
                .affectedRecordId(recordId)
                .oldValue(oldValue)
                .newValue(newValue)
                .ipAddress(ip)
                .build();
        auditLogRepository.save(log);
    }

    @Transactional(readOnly = true)
    public Page<AuditLog> findAll(Pageable pageable) {
        return auditLogRepository.findAll(pageable);
    }

    @Transactional(readOnly = true)
    public Page<AuditLog> findByUserId(Long userId, Pageable pageable) {
        return auditLogRepository.findByUserId(userId, pageable);
    }
}
