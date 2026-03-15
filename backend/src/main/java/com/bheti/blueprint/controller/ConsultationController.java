package com.bheti.blueprint.controller;

import com.bheti.blueprint.entity.ConsultationRequest;
import com.bheti.blueprint.service.ConsultationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/consultations")
@RequiredArgsConstructor
public class ConsultationController {

    private final ConsultationService service;

    @PostMapping("/create")
    public ResponseEntity<ConsultationRequest> createConsultation(
            @RequestBody ConsultationRequest request
    ) {
        return ResponseEntity.ok(service.createConsultation(request));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ConsultationRequest>> getAllConsultations() {
        return ResponseEntity.ok(service.getAllConsultations());
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ConsultationRequest> updateStatus(
            @PathVariable Long id,
            @RequestParam ConsultationRequest.Status status
    ) {
        return ResponseEntity.ok(service.updateStatus(id, status));
    }
}
