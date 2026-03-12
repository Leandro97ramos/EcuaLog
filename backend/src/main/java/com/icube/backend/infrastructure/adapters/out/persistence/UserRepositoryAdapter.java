package com.icube.backend.infrastructure.adapters.out.persistence;

import com.icube.backend.domain.model.Role;
import com.icube.backend.domain.model.User;
import com.icube.backend.domain.port.out.UserRepository;
import com.icube.backend.infrastructure.adapters.out.persistence.entity.RoleEntity;
import com.icube.backend.infrastructure.adapters.out.persistence.entity.UserEntity;
import com.icube.backend.infrastructure.adapters.out.persistence.repository.UserJpaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class UserRepositoryAdapter implements UserRepository {

    private final UserJpaRepository jpaRepository;

    @Override
    public User save(User user) {
        return toDomain(jpaRepository.save(toEntity(user)));
    }

    @Override
    public Optional<User> findById(Long id) {
        return jpaRepository.findById(id).map(this::toDomain);
    }

    @Override
    public Optional<User> findByUsername(String username) {
        return jpaRepository.findByUsernameWithRoles(username).map(this::toDomain);
    }

    @Override
    public Optional<User> findByEmail(String email) {
        return jpaRepository.findByEmail(email).map(this::toDomain);
    }

    @Override
    public List<User> findAll() {
        return jpaRepository.findAll().stream().map(this::toDomain).collect(Collectors.toList());
    }

    @Override
    public void deleteById(Long id) {
        jpaRepository.deleteById(id);
    }

    @Override
    public boolean existsByUsername(String username) {
        return jpaRepository.existsByUsername(username);
    }

    @Override
    public boolean existsByEmail(String email) {
        return jpaRepository.existsByEmail(email);
    }

    public User toDomain(UserEntity entity) {
        Set<Role> roles = entity.getRoles() == null ? Set.of() :
                entity.getRoles().stream().map(this::roleToDomain).collect(Collectors.toSet());
        return User.builder()
                .id(entity.getId())
                .username(entity.getUsername())
                .email(entity.getEmail())
                .password(entity.getPassword())
                .fullName(entity.getFullName())
                .status(entity.getStatus())
                .isActive(entity.isActive())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .roles(roles)
                .build();
    }

    private Role roleToDomain(RoleEntity e) {
        return Role.builder()
                .id(e.getId())
                .name(e.getName())
                .description(e.getDescription())
                .status(e.getStatus())
                .isActive(e.isActive())
                .createdAt(e.getCreatedAt())
                .build();
    }

    private UserEntity toEntity(User user) {
        Set<RoleEntity> roleEntities = user.getRoles() == null ? Set.of() :
                user.getRoles().stream().map(r -> RoleEntity.builder()
                        .id(r.getId())
                        .name(r.getName())
                        .build()).collect(Collectors.toSet());
        return UserEntity.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .password(user.getPassword())
                .fullName(user.getFullName())
                .status(user.getStatus() != null ? user.getStatus() : "ACTIVE")
                .isActive(user.isActive())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .roles(roleEntities)
                .build();
    }
}
