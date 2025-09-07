
import React, { useState, useEffect } from 'react';
import { getArticles } from '../lib/api';
import { Article } from '../types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const CommunityPage = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setIsLoading(true);
        const articlesData = await getArticles();
        setArticles(articlesData);
      } catch (err) {
        setError('Failed to load articles.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchArticles();
  }, []);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight">Community Hub</h1>
        <p className="max-w-2xl mx-auto mt-2 text-lg text-muted-foreground">
          Learn about the benefits of millets, discover new recipes, and read about sustainable farming practices.
        </p>
      </div>
      
      {isLoading ? (
        <p>Loading articles...</p>
      ) : error ? (
        <p className="text-destructive text-center">{error}</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map(article => (
            <Card key={article.id} className="flex flex-col overflow-hidden">
              <img src={article.imageUrl} alt={article.title} className="h-48 w-full object-cover" />
              <CardHeader>
                <CardTitle>{article.title}</CardTitle>
                <CardDescription>By {article.author} on {new Date(article.publishDate).toLocaleDateString()}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{article.excerpt}</p>
              </CardContent>
              <CardFooter>
                  <Button variant="outline" className="w-full">Read More</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default CommunityPage;
