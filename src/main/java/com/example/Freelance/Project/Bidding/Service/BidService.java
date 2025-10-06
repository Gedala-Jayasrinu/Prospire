package com.example.Freelance.Project.Bidding.Service;

import com.example.Freelance.Project.Bidding.Dto.BidRequest;
import com.example.Freelance.Project.Bidding.Dto.BidResponse;
import com.example.Freelance.Project.Bidding.Entity.Bid;
import com.example.Freelance.Project.Bidding.Entity.Project;
import com.example.Freelance.Project.Bidding.Entity.User;
import com.example.Freelance.Project.Bidding.Repository.BidRepository;
import com.example.Freelance.Project.Bidding.Repository.ProjectRepository;
import com.example.Freelance.Project.Bidding.Repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BidService {

    private final BidRepository bidRepository;
    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public BidService(BidRepository bidRepository, ProjectRepository projectRepository, UserRepository userRepository) {
        this.bidRepository = bidRepository;
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
    }

    // Endpoint: POST /api/projects/{projectId}/bids
    // Role: FREELANCER
    // Purpose: Allows a freelancer to submit a bid on an unassigned project.
    // Input: projectId (path variable), BidRequest (contains amount and message)
    // Output: BidResponse (details of the submitted bid)
    // Checks: Ensures the user is a freelancer, the project exists, and it’s not already assigned.
    public BidResponse submitBid(Long projectId, BidRequest request) {
        User freelancer = getAuthenticatedUser();
        if (!freelancer.getRole().name().equals("FREELANCER")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only freelancers can submit bids");
        }

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));

        if (project.isAssigned()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Project already assigned");
        }

        Bid bid = new Bid();
        bid.setProject(project);
        bid.setFreelancer(freelancer);
        bid.setAmount(request.getAmount());
        bid.setMessage(request.getMessage());
        bid.setAccepted(false);

        bid = bidRepository.save(bid);
        return mapToBidResponse(bid);
    }

    // Endpoint: GET /api/projects/{projectId}/bids
    // Role: CLIENT
    // Purpose: Allows a client to view all bids for a specific project they own.
    // Input: projectId (path variable)
    // Output: List<BidResponse> (list of bids for the project)
    // Checks: Ensures the user is the project owner (client) and the project exists.
    public List<BidResponse> getProjectBids(Long projectId) {
        User client = getAuthenticatedUser();
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));

        if (!project.getClient().getEmail().equals(client.getEmail())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only the project owner can view bids");
        }

        return bidRepository.findByProject(project)
                .stream()
                .map(this::mapToBidResponse)
                .collect(Collectors.toList());
    }

    // Endpoint: GET /api/bids/freelancer
    // Role: FREELANCER
    // Purpose: Allows a freelancer to view all bids they have submitted across all projects.
    // Input: None (uses authenticated user’s email)
    // Output: List<BidResponse> (list of the freelancer’s bids)
    // Checks: Ensures the user is a freelancer.
    public List<BidResponse> getFreelancerBids() {
        User freelancer = getAuthenticatedUser();
        if (!freelancer.getRole().name().equals("FREELANCER")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only freelancers can view their bids");
        }

        return bidRepository.findByFreelancer(freelancer)
                .stream()
                .map(this::mapToBidResponse)
                .collect(Collectors.toList());
    }

    // Endpoint: POST /api/projects/{projectId}/bids/{bidId}/accept
    // Role: CLIENT
    // Purpose: Allows a client to accept a specific bid for their project, assigning the project to the bidding freelancer.
    // Input: projectId (path variable), bidId (path variable)
    // Output: BidResponse (details of the accepted bid)
    // Checks: Ensures the user is the project owner (client), the project exists, it’s not already assigned,
    //         and the bid belongs to the project.
    public BidResponse acceptBid(Long projectId, Long bidId) {
        User client = getAuthenticatedUser();
        if (!client.getRole().name().equals("CLIENT")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only clients can accept bids");
        }

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));

        if (!project.getClient().getEmail().equals(client.getEmail())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only the project owner can accept bids");
        }

        if (project.isAssigned()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Project already assigned");
        }

        Bid bid = bidRepository.findById(bidId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Bid not found"));

        if (!bid.getProject().getId().equals(projectId)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Bid does not belong to this project");
        }

        bid.setAccepted(true);
        project.setFreelancer(bid.getFreelancer());
        project.setAssigned(true);

        bidRepository.save(bid);
        projectRepository.save(project);

        return mapToBidResponse(bid);
    }

    // Helper: Retrieves the authenticated user from SecurityContext.
    // Used by all methods to get the current user’s details.
    private User getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
    }

    // Helper: Maps a Bid entity to a BidResponse DTO for API responses.
    private BidResponse mapToBidResponse(Bid bid) {
        BidResponse response = new BidResponse();
        response.setId(bid.getId());
        response.setProjectId(bid.getProject().getId());
        response.setFreelancerEmail(bid.getFreelancer().getEmail());
        response.setAmount(bid.getAmount());
        response.setMessage(bid.getMessage());
        response.setAccepted(bid.isAccepted());
        return response;
    }
}