package com.gamevault.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import javax.servlet.http.HttpSession;
import java.util.Map;

@Controller
public class AuthController {

    // Handles GET /GAMEVAULT/ (root URL)
    @GetMapping("/")
    public String home() {
        return "forward:/login.html"; // Change to "forward:/index.html" if you want index.html first
    }

    // Handles POST /GAMEVAULT/login from login.html
    @PostMapping("/login")
    public String login(@RequestParam String username,
                        @RequestParam String password,
                        HttpSession session) {

        if ("admin".equals(username) && "admin123".equals(password)) {
            session.setAttribute("user", username);
            return "redirect:/index.html";
        }
        return "redirect:/login.html?error=true";
    }

    // Handles GET /GAMEVAULT/logout
    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();
        return "redirect:/logout.html";
    }


    // Simple REST API endpoint to verify backend is active
    @GetMapping("/api/status")
    @ResponseBody
    public Map<String, String> status(HttpSession session) {
        String user = (String) session.getAttribute("user");
        return Map.of(
            "app", "GAMEVAULT",
            "status", "UP",
            "loggedInUser", user != null ? user : "Guest"
        );
    }
}
