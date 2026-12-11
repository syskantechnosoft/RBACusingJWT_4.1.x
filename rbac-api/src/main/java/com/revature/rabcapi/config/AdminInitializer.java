package com.revature.rabcapi.config;

import java.util.Locale;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.revature.rabcapi.model.AppUser;
import com.revature.rabcapi.model.Role;
import com.revature.rabcapi.repository.UserRepository;

@Configuration
public class AdminInitializer {

	@Bean
	CommandLineRunner createAdmin(UserRepository repository, PasswordEncoder encoder,
			@Value("${app.admin.email}") String adminEmail, @Value("${app.admin.password}") String adminPassword) {

		return args -> {
			String email = adminEmail.trim().toLowerCase(Locale.ROOT);

			if (repository.existsByEmail(email)) {
				return;
			}

			AppUser admin = new AppUser();
			admin.setName("Administrator");
			admin.setEmail(email);
			admin.setPassword(encoder.encode(adminPassword));
			admin.setRole(Role.ADMIN);

			repository.save(admin);
		};
	}
}
