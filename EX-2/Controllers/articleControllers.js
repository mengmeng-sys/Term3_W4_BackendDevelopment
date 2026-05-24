import {
    articles,
    journalists,
    categories
} from '../models/data.js';
// 1. Articles Resource
// • GET /articles — Get all articles
const getAllArticles = (req,res) =>{
 res.json(articles);
};
// • GET /articles/:id — Get a single article by ID
const getArticleById = (req,res) =>{
 const articleID = parseInt(req.params.id);
 const article = articles.find(a =>a.id ===articleID);
 if(!article) return res.status(404).json({error:'Article not found'});
 res.json(article);
};
// • POST /articles — Create a new article
const createArticle = (req,res) =>{
 const {title,content,journalistId,categoryId} = req.body;
 const isFoundJournalistId = journalists.find(j => j.id === parseInt(journalistId));
 const isFoundCategoryId = categories.find(c => c.id === parseInt(categoryId));
 if(!title || !content) return res.status(400).json({error:'Title and Content are required'});
 if(!isFoundJournalistId || !isFoundCategoryId) return res.status(404).json({error:'Wrong journalist & category ID'});
 const newArticle = {
  id: articles.length > 0 ? Math.max(...articles.map(a => a.id)) + 1 : 1,
  title,
  content,
  journalistId,
  categoryId
 };
 articles.push(newArticle)
 res.status(201).json(newArticle);
};
// • PUT /articles/:id — Update an existing article
const updateArticle = (req,res) => {
 const articleID = parseInt(req.params.id);
 const {title,content} = req.body;
 const article = articles.find(a =>a.id ===articleID);
 if(!article) return res.status(404).json({error:'Article not found'});   
 if(title) article.title = title;
 if(content) article.content = content;
 res.json(article);
}
// • DELETE /articles/:id — Delete an article
const deleteArticle = (req,res) => {
 const articleID = parseInt(req.params.id);
 const index = articles.findIndex(a => a.id ===articleID);
 if(index === -1) return res.status(404).json({ error: 'Article not found' });
  articles.splice(index, 1);
  res.status(204).send();
}

export {
    getAllArticles,
    getArticleById,
    createArticle,
    updateArticle,
    deleteArticle
};
