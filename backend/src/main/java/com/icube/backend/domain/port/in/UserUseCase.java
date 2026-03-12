package com.icube.backend.domain.port.in;

import com.icube.backend.domain.model.User;

import java.util.List;
import java.util.Optional;

public interface UserUseCase {

    User createUser(User user, String roleName);

    Optional<User> findById(Long id);

    Optional<User> findByUsername(String username);

    List<User> findAll();

    User updateUser(Long id, User user);

    void deleteUser(Long id);

    User assignRole(Long userId, String roleName);
}
