package com.icube.backend.domain.port.in;

import com.icube.backend.domain.model.User;

public interface AuthUseCase {

    String login(String username, String password);

    User register(User user);
}
