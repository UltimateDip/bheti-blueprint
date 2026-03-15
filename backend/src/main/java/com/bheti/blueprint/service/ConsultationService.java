package com.bheti.blueprint.service;

import com.bheti.blueprint.entity.ConsultationRequest;
import com.bheti.blueprint.repository.ConsultationRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ConsultationService {

    private final ConsultationRequestRepository repository;

    public ConsultationRequest createConsultation(ConsultationRequest request) {
        request.setStatus(ConsultationRequest.Status.PENDING);
        return repository.save(request);
    }

    public List<ConsultationRequest> getAllConsultations() {
        return repository.findAll();
    }

    public ConsultationRequest updateStatus(Long id, ConsultationRequest.Status status) {
        ConsultationRequest request = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Consultation not found"));
        request.setStatus(status);
        return repository.save(request);
    }
}
