package com.example.Freelance.Project.Bidding.Dto;



public class AuthResponse {
    private String token;
    private String role;  // Add this field

    public AuthResponse(String token, String role) {  // Update constructor
        this.token = token;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public String getRole() {  // Add getter
        return role;
    }
}