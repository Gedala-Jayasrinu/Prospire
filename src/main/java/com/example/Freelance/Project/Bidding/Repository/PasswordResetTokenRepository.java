package com.example.Freelance.Project.Bidding.Repository;



import com.example.Freelance.Project.Bidding.Entity.PasswordResetToken;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, Long> {
    PasswordResetToken findByToken(String token);
    void deleteByUserId(Long userId);
}
