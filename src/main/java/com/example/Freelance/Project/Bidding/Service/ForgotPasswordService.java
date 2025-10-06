package com.example.Freelance.Project.Bidding.Service;

import com.example.Freelance.Project.Bidding.Entity.PasswordResetToken;
import com.example.Freelance.Project.Bidding.Entity.User;
import com.example.Freelance.Project.Bidding.Repository.PasswordResetTokenRepository;
import com.example.Freelance.Project.Bidding.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/*
@Service
public class ForgotPasswordService {
    private static final Logger logger = LoggerFactory.getLogger(ForgotPasswordService.class);

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final EmailService emailService;
    private final BCryptPasswordEncoder passwordEncoder;
    // Removed @Value("${app.base-url}") since we're not using it for testing
    // private final String baseUrl; // Commented out for now

    public ForgotPasswordService(UserRepository userRepository, PasswordResetTokenRepository tokenRepository,
                                 EmailService emailService, BCryptPasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.tokenRepository = tokenRepository;
        this.emailService = emailService;
        this.passwordEncoder = passwordEncoder;
        // No baseUrl injection for testing
    }

    @Transactional
    public void initiatePasswordReset(String email) {
        Optional<User> userOptional = userRepository.findByEmail(email);
        User user = userOptional.orElse(null);
        if (user != null) {
            tokenRepository.deleteByUserId(user.getId());
            PasswordResetToken token = new PasswordResetToken(user);
            tokenRepository.save(token);
            // Instead of sending an email with a link, log the token for manual testing
            logger.info("Password reset token generated for user {}: {}", user.getEmail(), token.getToken());
            logger.info("Use this token with /api/auth/reset-password to reset the password.");
            // Comment out or remove email sending for testing
            // String resetLink = baseUrl + "/reset-password?token=" + token.getToken();
            // emailService.sendResetPasswordEmail(user.getEmail(), resetLink);
        } else {
            logger.info("No user found with email: {}", email); // Log for debugging
        }
    }

    @Transactional
    public boolean resetPassword(String token, String newPassword) {
        PasswordResetToken resetToken = tokenRepository.findByToken(token);
        if (resetToken == null || resetToken.isExpired()) {
            logger.warn("Invalid or expired token: {}", token);
            return false;
        }
        User user = resetToken.getUser();
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        tokenRepository.deleteByUserId(user.getId());
        logger.info("Password reset successfully for user: {}", user.getEmail());
        return true;
    }*/
/*
@Service
public class ForgotPasswordService {
    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final EmailService emailService;
    private final BCryptPasswordEncoder passwordEncoder;
    private final String baseUrl;

    public ForgotPasswordService(UserRepository userRepository, PasswordResetTokenRepository tokenRepository,
                                 EmailService emailService, BCryptPasswordEncoder passwordEncoder,
                                 @Value("${app.base-url}") String baseUrl) {
        this.userRepository = userRepository;
        this.tokenRepository = tokenRepository;
        this.emailService = emailService;
        this.passwordEncoder = passwordEncoder;
        this.baseUrl = baseUrl;
    }

    @Transactional
    public void initiatePasswordReset(String email) {
        Optional<User> userOptional = userRepository.findByEmail(email);
        User user = userOptional.orElse(null);
        if (user != null) {
            tokenRepository.deleteByUserId(user.getId());
            PasswordResetToken token = new PasswordResetToken(user);
            tokenRepository.save(token);
            String resetLink = baseUrl + "/reset-password?token=" + token.getToken();
            emailService.sendResetPasswordEmail(user.getEmail(), resetLink);
        }
    }

    @Transactional
    public boolean resetPassword(String token, String newPassword) {
        PasswordResetToken resetToken = tokenRepository.findByToken(token);
        if (resetToken == null || resetToken.isExpired()) {
            return false;
        }
        User user = resetToken.getUser();
        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        tokenRepository.deleteByUserId(user.getId());
        return true;
}

}*/

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class ForgotPasswordService {

    private final UserRepository userRepository;
    private final PasswordResetTokenRepository tokenRepository;
    private final EmailService emailService;
    private final BCryptPasswordEncoder passwordEncoder;
    private final String baseUrl;

    public ForgotPasswordService(UserRepository userRepository,
                                 PasswordResetTokenRepository tokenRepository,
                                 EmailService emailService,
                                 BCryptPasswordEncoder passwordEncoder,
                                 @Value("${app.base-url}") String baseUrl) {
        this.userRepository = userRepository;
        this.tokenRepository = tokenRepository;
        this.emailService = emailService;
        this.passwordEncoder = passwordEncoder;
        this.baseUrl = baseUrl;
    }

    @Transactional
    public void initiatePasswordReset(String email) {
        Optional<User> userOptional = userRepository.findByEmail(email);
        if (userOptional.isPresent()) {
            User user = userOptional.get();

            // delete old token and flush to DB immediately
            tokenRepository.deleteByUserId(user.getId());
            tokenRepository.flush();

            PasswordResetToken token = new PasswordResetToken(user);
            tokenRepository.save(token);

            String resetLink = baseUrl + "/reset-password?token=" + token.getToken();
            emailService.sendResetPasswordEmail(user.getEmail(), resetLink);
        }
    }

    @Transactional
    public boolean resetPassword(String token, String newPassword) {
        try {
            PasswordResetToken resetToken = tokenRepository.findByToken(token);
            if (resetToken == null) {
                throw new IllegalArgumentException("Invalid reset token.");
            }
            if (resetToken.isExpired()) {
                throw new IllegalStateException("Reset token has expired.");
            }
            User user = resetToken.getUser();
            user.setPassword(passwordEncoder.encode(newPassword));
            userRepository.save(user);
            tokenRepository.deleteByUserId(user.getId());
            return true;
        } catch (Exception e) {
            throw new RuntimeException("Error while resetting password: " + e.getMessage(), e);
        }
    }
}

