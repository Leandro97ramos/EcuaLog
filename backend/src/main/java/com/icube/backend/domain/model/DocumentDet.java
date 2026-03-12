package com.icube.backend.domain.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DocumentDet {

    private Long id;
    private Long documentId;
    private Long configuracionDetId;
    private String configuracionDetNombre;
    private String value;
    private LocalDateTime createdAt;
}
