package com.example.Freelance.Project.Bidding.Controller;



import com.example.Freelance.Project.Bidding.Dto.BidRequest;
import com.example.Freelance.Project.Bidding.Dto.BidResponse;
import com.example.Freelance.Project.Bidding.Dto.ProjectResponse;
import com.example.Freelance.Project.Bidding.Service.BidService;
import com.example.Freelance.Project.Bidding.Service.ProjectService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/freelancer")
public class FreelancerController {

    private final ProjectService projectService;
    private final BidService bidService;

    public FreelancerController(ProjectService projectService, BidService bidService) {
        this.projectService = projectService;
        this.bidService = bidService;
    }

    @GetMapping("/projects")
    public ResponseEntity<List<ProjectResponse>> getAvailableProjects() {
        return ResponseEntity.ok(projectService.getAvailableProjects());
    }

    @PostMapping("/projects/{projectId}/bids")
    public ResponseEntity<BidResponse> submitBid(@PathVariable Long projectId, @RequestBody BidRequest request) {
        return ResponseEntity.ok(bidService.submitBid(projectId, request));
    }

    @GetMapping("/bids")
    public ResponseEntity<List<BidResponse>> getFreelancerBids() {
        return ResponseEntity.ok(bidService.getFreelancerBids());
    }
}