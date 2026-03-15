package com.bheti.blueprint.service;

import com.bheti.blueprint.entity.Expert;
import com.bheti.blueprint.repository.ExpertRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ExpertService {

    private final ExpertRepository repository;

    public List<Expert> getAllExperts() {
        return repository.findAll();
    }
    
    public List<Expert> getExpertsByRole(String role) {
        return repository.findByRole(role);
    }

    public Expert createExpert(Expert expert) {
        return repository.save(expert);
    }

    public void deleteExpert(Long id) {
        repository.deleteById(id);
    }
}
