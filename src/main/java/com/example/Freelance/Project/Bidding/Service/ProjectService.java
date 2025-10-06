package com.example.Freelance.Project.Bidding.Service;

import com.example.Freelance.Project.Bidding.Dto.ProjectRequest;
import com.example.Freelance.Project.Bidding.Dto.ProjectResponse;
import com.example.Freelance.Project.Bidding.Entity.Project;
import com.example.Freelance.Project.Bidding.Entity.User;
import com.example.Freelance.Project.Bidding.Repository.ProjectRepository;
import com.example.Freelance.Project.Bidding.Repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final UserRepository userRepository;

    public ProjectService(ProjectRepository projectRepository, UserRepository userRepository) {
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
    }

    // Endpoint: POST /api/projects/create
    // Role: CLIENT
    // Purpose: Allows a client to create a new project that freelancers can bid on.
    // Input: ProjectRequest (contains title, description, budget, and deadline)
    // Output: ProjectResponse (details of the created project)
    // Checks: Ensures the authenticated user has the CLIENT role and sets the project’s client to the authenticated user.
    public ProjectResponse createProject(ProjectRequest request) {
        User client = getAuthenticatedUser();
        if (!client.getRole().name().equals("CLIENT")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only clients can create projects");
        }

        Project project = new Project();
        project.setTitle(request.getTitle());
        project.setDescription(request.getDescription());
        project.setBudget(request.getBudget());
        project.setDeadline(request.getDeadline());
        project.setClient(client);
        project.setAssigned(false); // New projects are unassigned by default

        project = projectRepository.save(project);
        return mapToProjectResponse(project);
    }

    // Endpoint: GET /api/projects/client
    // Role: CLIENT
    // Purpose: Allows a client to view all projects they have created.
    // Input: None (uses authenticated user’s email to filter projects)
    // Output: List<ProjectResponse> (list of projects owned by the client)
    // Checks: Ensures the authenticated user has the CLIENT role.
    public List<ProjectResponse> getClientProjects() {
        User client = getAuthenticatedUser();
        if (!client.getRole().name().equals("CLIENT")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only clients can view their projects");
        }

        return projectRepository.findByClient(client)
                .stream()
                .map(this::mapToProjectResponse)
                .collect(Collectors.toList());
    }

    // Endpoint: GET /api/projects/available
    // Role: FREELANCER (or Both, depending on access control)
    // Purpose: Allows freelancers to view unassigned projects they can bid on.
    // Input: None
    // Output: List<ProjectResponse> (list of unassigned projects)
    // Note: Currently, this method has no role restriction, so clients could access it.
    //       Consider adding a FREELANCER role check for stricter access control.
    public List<ProjectResponse> getAvailableProjects() {
        return projectRepository.findByIsAssignedFalse()
                .stream()
                .map(this::mapToProjectResponse)
                .collect(Collectors.toList());
    }

    // Helper: Retrieves the authenticated user from SecurityContext.
    // Used by createProject and getClientProjects to get the current user’s details.
    private User getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
    }

    // Helper: Maps a Project entity to a ProjectResponse DTO for API responses.
    // Includes project details like title, description, and emails of client/freelancer.
    private ProjectResponse mapToProjectResponse(Project project) {
        ProjectResponse response = new ProjectResponse();
        response.setId(project.getId());
        response.setTitle(project.getTitle());
        response.setDescription(project.getDescription());
        response.setBudget(project.getBudget());
        response.setDeadline(project.getDeadline());
        response.setClientEmail(project.getClient().getEmail());
        response.setFreelancerEmail(project.getFreelancer() != null ? project.getFreelancer().getEmail() : null);
        response.setAssigned(project.isAssigned());
        return response;
    }
}