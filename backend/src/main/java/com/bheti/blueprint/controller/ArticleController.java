package com.bheti.blueprint.controller;

import com.bheti.blueprint.entity.Article;
import com.bheti.blueprint.service.ArticleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/articles")
@RequiredArgsConstructor
public class ArticleController {

    private final ArticleService service;

    @GetMapping
    public ResponseEntity<List<Article>> getAllArticles(@RequestParam(required = false) Article.Status status) {
        if (status != null) {
            return ResponseEntity.ok(service.getArticlesByStatus(status));
        }
        return ResponseEntity.ok(service.getApprovedArticles());
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Article>> getEverySingleArticle() {
        return ResponseEntity.ok(service.getAllArticles());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Article> getArticleById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getArticleById(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Article> createArticle(@RequestBody Article article) {
        return ResponseEntity.ok(service.createArticle(article));
    }

    @PostMapping("/submit")
    public ResponseEntity<Article> submitArticle(@RequestBody Article article) {
        return ResponseEntity.ok(service.submitArticle(article));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Article> updateArticleStatus(
            @PathVariable Long id, 
            @RequestParam Article.Status status) {
        return ResponseEntity.ok(service.updateArticleStatus(id, status));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteArticle(@PathVariable Long id) {
        service.deleteArticle(id);
        return ResponseEntity.noContent().build();
    }
}
