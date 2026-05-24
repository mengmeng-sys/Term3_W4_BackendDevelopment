import {
    articles,
    journalists,
    categories
} from '../models/data.js';
// 3. Categories Resource
// • GET /categories — Get all categories
const getAllCategories = (req,res) =>{
 res.json(categories);
};
// • GET /categories/:id — Get a single category
const getCategoryById = (req,res) =>{
 const categoryID = parseInt(req.params.id);
 const category = categories.find(c =>c.id ===categoryID);
 if(!category) return res.status(404).json({error:'Category not found'});
 res.json(category);
}
// • POST /categories — Add a new category
const createCategory = (req,res) =>{
 const { name } = req.body;
 if (!name) return res.status(400).json({ error: 'Name is required' });
 const newCategory = {
     id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
     name
 };
 categories.push(newCategory);
 res.status(201).json(newCategory);
};
// • PUT /categories/:id — Update a category
const updateCategory = (req,res) => {
 const categoryID = parseInt(req.params.id);
 const { name } = req.body;
 const category = categories.find(c =>c.id ===categoryID);
 if(!category) return res.status(404).json({error:'Category not found'});   
 if(name) category.name = name;
 res.json(category);
}
// • DELETE /categories/:id — Delete a category
const deleteCategory = (req,res) => {
 const categoryID = parseInt(req.params.id); 
 const index = categories.findIndex(c => c.id === categoryID);
 if (index === -1) return res.status(404).json({ error: 'Category not found' });
 categories.splice(index, 1);
 res.status(204).send();
};
// • GET /categories/:id/articles — Articles from a categories
const getArticlesByCategory = (req, res) => {
    const categoryId = parseInt(req.params.id);
    const category = categories.find(c => c.id === categoryId); 
    if (!category) return res.status(404).json({ error: 'Category not found' });
    const categoryArticles = articles.filter(a => a.categoryId === categoryId);
    res.json(categoryArticles);
};

export {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
    getArticlesByCategory
};