package com.example.Freelance.Project.Bidding.Repository;

import com.example.Freelance.Project.Bidding.Entity.Bid;
import com.example.Freelance.Project.Bidding.Entity.Project;
import com.example.Freelance.Project.Bidding.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BidRepository extends JpaRepository<Bid, Long> {
    List<Bid> findByProject(Project project);
    List<Bid> findByFreelancer(User freelancer);
}