package com.example.Freelance.Project.Bidding.Controller;

import com.example.Freelance.Project.Bidding.Dto.BidResponse;
import com.example.Freelance.Project.Bidding.Dto.ProjectRequest;
import com.example.Freelance.Project.Bidding.Dto.ProjectResponse;
import com.example.Freelance.Project.Bidding.Service.ProjectService;
import com.example.Freelance.Project.Bidding.Service.BidService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/client")
public class ClientController {

    private final ProjectService projectService;
    private final BidService bidService;

    public ClientController(ProjectService projectService, BidService bidService) {
        this.projectService = projectService;
        this.bidService = bidService;
    }

    @PostMapping("/projects")
    public ResponseEntity<ProjectResponse> createProject(@RequestBody ProjectRequest request) {
        return ResponseEntity.ok(projectService.createProject(request));
    }

    @GetMapping("/projects")
    public ResponseEntity<List<ProjectResponse>> getClientProjects() {
        return ResponseEntity.ok(projectService.getClientProjects());
    }

    @GetMapping("/projects/{projectId}/bids")
    public ResponseEntity<List<BidResponse>> getProjectBids(@PathVariable Long projectId) {
        return ResponseEntity.ok(bidService.getProjectBids(projectId));
    }

    @PostMapping("/projects/{projectId}/bids/{bidId}/accept")
    public ResponseEntity<BidResponse> acceptBid(@PathVariable Long projectId, @PathVariable Long bidId) {
        return ResponseEntity.ok(bidService.acceptBid(projectId, bidId));
    }
}