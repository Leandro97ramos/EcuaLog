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
public class MasterType {

    private Long id;
    private String code;
    private String name;
    private String description;
    private boolean isActive;
    private LocalDateTime createdAt;
}
