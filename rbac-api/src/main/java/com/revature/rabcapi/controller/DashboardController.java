package com.revature.rabcapi.controller;

import java.util.Map;

import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class DashboardController {

	@GetMapping("/user/dashboard")
	public Map<String, String> userDashboard(JwtAuthenticationToken authentication) {

		return Map.of("message", "Welcome to the User Dashboard", "email", authentication.getName());
	}

	@GetMapping("/admin/dashboard")
	public Map<String, String> adminDashboard() {

		return Map.of("message", "Welcome to the Admin Dashboard");
	}
}
