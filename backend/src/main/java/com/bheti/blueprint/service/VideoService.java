package com.bheti.blueprint.service;

import com.bheti.blueprint.entity.Video;
import com.bheti.blueprint.repository.VideoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VideoService {

    private final VideoRepository repository;

    public List<Video> getAllVideos() {
        return repository.findAll();
    }

    public List<Video> getVideosByCategory(String category) {
        return repository.findByCategory(category);
    }
    
    public Video createVideo(Video video) {
        return repository.save(video);
    }

    public void deleteVideo(Long id) {
        repository.deleteById(id);
    }
}
