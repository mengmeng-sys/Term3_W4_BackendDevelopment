import {
    getAllArticles,
    getArticleById,
    createArticle,
    updateArticle,
    deleteArticle
} from '../Controllers/articleControllers.js';
import {   
    getAllJournalists,
    getJournalistById,
    createJournalist,
    updateJournalist,
    deleteJournalist,
    getArticlesByJournalist
} from '../Controllers/journalistControllers.js';
import {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
    getArticlesByCategory
} from '../Controllers/categoryControllers.js';
import express from 'express';
const router = express.Router();

// 1. Articles Resource
// • GET /articles — Get all articles
router.get('/articles', getAllArticles);
// • GET /articles/:id — Get a single article by ID
router.get('/articles/:id', getArticleById); 
// • POST /articles — Create a new article
router.post('/articles', createArticle);
// • PUT /articles/:id — Update an existing article
router.put('/articles/:id', updateArticle);
// • DELETE /articles/:id — Delete an article
router.delete('/articles/:id', deleteArticle);

// 2. Journalists Resource
// • GET /journalists — Get all journalists
router.get('/journalists',getAllJournalists);
// • GET /journalists/:id — Get a single journalist
router.get('/journalists/:id',getJournalistById);
// • POST /journalists — Create a new journalist
router.post('/journalists',createJournalist);
// • PUT /journalists/:id — Update journalist info
router.put('/journalists/:id',updateJournalist);
// • DELETE /journalists/:id — Delete a journalist
router.delete('/journalists/:id',deleteJournalist);
// • GET /journalists/:id/articles — Article by specific journalist
router.get('/journalists/:id/articles',getArticlesByJournalist);
// 3. Categories Resource
// • GET /categories — Get all categories
router.get('/categories',getAllCategories);
// • GET /categories/:id — Get a single category
router.get('/categories/:id',getCategoryById);
// • POST /categories — Add a new category
router.post('/categories',createCategory);
// • PUT /categories/:id — Update a category
router.put('/categories/:id',updateCategory);
// • DELETE /categories/:id — Delete a category
router.delete('/categories/:id',deleteCategory);
// • GET /categories/:id/articles — Articles from a categories
router.get('/categories/:id/articles',getArticlesByCategory);
export default router;
