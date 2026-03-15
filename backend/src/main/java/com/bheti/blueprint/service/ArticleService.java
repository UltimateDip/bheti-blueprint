package com.bheti.blueprint.service;

import com.bheti.blueprint.entity.Article;
import com.bheti.blueprint.repository.ArticleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ArticleService {

    private final ArticleRepository repository;

    public List<Article> getAllArticles() {
        return repository.findAll();
    }

    public List<Article> getApprovedArticles() {
        return repository.findByStatus(Article.Status.APPROVED);
    }

    public List<Article> getArticlesByStatus(Article.Status status) {
        return repository.findByStatus(status);
    }
    
    public Article getArticleById(Long id) {
        return repository.findById(id).orElseThrow(() -> new RuntimeException("Article not found"));
    }

    public Article createArticle(Article article) {
        return repository.save(article);
    }

    public Article submitArticle(Article article) {
        article.setStatus(Article.Status.PENDING);
        return repository.save(article);
    }

    public Article updateArticleStatus(Long id, Article.Status status) {
        Article article = getArticleById(id);
        article.setStatus(status);
        return repository.save(article);
    }

    public void deleteArticle(Long id) {
        repository.deleteById(id);
    }
}
