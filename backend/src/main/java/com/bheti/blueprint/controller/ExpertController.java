package com.bheti.blueprint.controller;

import com.bheti.blueprint.entity.Expert;
import com.bheti.blueprint.service.ExpertService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/experts")
@RequiredArgsConstructor
public class ExpertController {

    private final ExpertService service;

    @GetMapping
    public ResponseEntity<List<Expert>> getAllExperts() {
        return ResponseEntity.ok(service.getAllExperts());
    }

    @GetMapping("/role/{role}")
    public ResponseEntity<List<Expert>> getExpertsByRole(@PathVariable String role) {
        return ResponseEntity.ok(service.getExpertsByRole(role));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Expert> createExpert(@RequestBody Expert expert) {
        return ResponseEntity.ok(service.createExpert(expert));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteExpert(@PathVariable Long id) {
        service.deleteExpert(id);
        return ResponseEntity.noContent().build();
    }
}
