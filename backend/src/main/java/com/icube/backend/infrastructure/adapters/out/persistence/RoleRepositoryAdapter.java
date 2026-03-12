package com.icube.backend.infrastructure.adapters.out.persistence;

import com.icube.backend.domain.model.Role;
import com.icube.backend.domain.port.out.RoleRepository;
import com.icube.backend.infrastructure.adapters.out.persistence.entity.RoleEntity;
import com.icube.backend.infrastructure.adapters.out.persistence.repository.RoleJpaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class RoleRepositoryAdapter implements RoleRepository {

    private final RoleJpaRepository jpaRepository;

    @Override
    public Role save(Role role) {
        return toDomain(jpaRepository.save(toEntity(role)));
    }

    @Override
    public Optional<Role> findById(Long id) {
        return jpaRepository.findById(id).map(this::toDomain);
    }

    @Override
    public Optional<Role> findByName(String name) {
        return jpaRepository.findByName(name).map(this::toDomain);
    }

    @Override
    public List<Role> findAll() {
        return jpaRepository.findAll().stream().map(this::toDomain).collect(Collectors.toList());
    }

    @Override
    public void deleteById(Long id) {
        jpaRepository.deleteById(id);
    }

    @Override
    public boolean existsByName(String name) {
        return jpaRepository.existsByName(name);
    }

    private Role toDomain(RoleEntity e) {
        return Role.builder()
                .id(e.getId())
                .name(e.getName())
                .description(e.getDescription())
                .status(e.getStatus())
                .isActive(e.isActive())
                .createdAt(e.getCreatedAt())
                .build();
    }

    private RoleEntity toEntity(Role r) {
        return RoleEntity.builder()
                .id(r.getId())
                .name(r.getName())
                .description(r.getDescription())
                .status(r.getStatus() != null ? r.getStatus() : "ACTIVE")
                .isActive(r.isActive())
                .build();
    }
}
