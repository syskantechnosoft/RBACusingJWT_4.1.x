package com.revature.rabcapi.service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Locale;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.revature.rabcapi.dto.AuthResponse;
import com.revature.rabcapi.dto.LoginRequest;
import com.revature.rabcapi.dto.RegisterRequest;
import com.revature.rabcapi.model.AppUser;
import com.revature.rabcapi.model.Role;
import com.revature.rabcapi.repository.UserRepository;

@Service
public class AuthService {

	private final UserRepository repository;
	private final PasswordEncoder encoder;
	private final JwtEncoder jwtEncoder;

	@Value("${app.jwt.expiration}")
	private long expirationSeconds;

	public AuthService(UserRepository repository, PasswordEncoder encoder, JwtEncoder jwtEncoder) {
		this.repository = repository;
		this.encoder = encoder;
		this.jwtEncoder = jwtEncoder;
	}

	public void register(RegisterRequest request) {
		String email = request.email().trim().toLowerCase(Locale.ROOT);

		if (repository.existsByEmail(email)) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");
		}

		AppUser user = new AppUser();
		user.setName(request.name());
		user.setEmail(email);
		user.setPassword(encoder.encode(request.password()));

		// Public registration always creates USER accounts.
		user.setRole(Role.USER);

		repository.save(user);
	}

	public AuthResponse login(LoginRequest request) {
		String email = request.email().trim().toLowerCase(Locale.ROOT);

		AppUser user = repository.findByEmail(email)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));

		if (!encoder.matches(request.password(), user.getPassword())) {

			throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
		}

		Instant now = Instant.now();

		JwtClaimsSet claims = JwtClaimsSet.builder().issuer("rolebasedauth").subject(user.getEmail()).issuedAt(now)
				.expiresAt(now.plus(expirationSeconds, ChronoUnit.SECONDS)).claim("role", user.getRole().name())
				.claim("name", user.getName()).build();

		JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();

		String token = jwtEncoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();

		return new AuthResponse(token, user.getRole().name(), user.getName());
	}
}
