import {
    articles,
    journalists,
    categories
} from '../models/data.js';
// 2. Journalists Resource
// • GET /journalists — Get all journalists
const getAllJournalists = (req,res) =>{
 res.json(journalists);
};
// • GET /journalists/:id — Get a single journalist
const getJournalistById = (req,res) =>{
 const journalistID = parseInt(req.params.id);
 const journalist = journalists.find(a =>a.id ===journalistID);
 if(!journalist) return res.status(404).json({error:'Journalist not found'});
 res.json(journalist);
};
// • POST /journalists — Create a new journalist
const createJournalist = (req,res) =>{
 const { name, email } = req.body;
 if (!name || !email) {
     return res.status(400).json({ error: 'Name and email are required' });
 }
 const newJournalist = {
     id: journalists.length > 0 ? Math.max(...journalists.map(j => j.id)) + 1 : 1,
     name,
     email
 };
 journalists.push(newJournalist);
 res.status(201).json(newJournalist);
};
// • PUT /journalists/:id — Update journalist info
const updateJournalist = (req, res) => {
  const journalistId = parseInt(req.params.id);
  const { name, email } = req.body;
  const journalist = journalists.find(u => u.id === journalistId);
  if (!journalist) return res.status(404).json({ error: 'Journalist not found' });
  if (name) journalist.name = name;
  if (email) journalist.email = email;
  res.json(journalist);
};
// • DELETE /journalists/:id — Delete a journalist
 const deleteJournalist = (req, res) => {
    const journalistId = parseInt(req.params.id);
    const index = journalists.findIndex(j => j.id === journalistId);
    if (index === -1) return res.status(404).json({ error: 'Journalist not found' });
    journalists.splice(index, 1);
    res.status(204).send();
};
// • GET /journalists/:id/articles — Article by specific journalist 
const getArticlesByJournalist = (req, res) => {
    const journalistId = parseInt(req.params.id);
    const journalist = journalists.find(j => j.id === journalistId);
    if (!journalist) return res.status(404).json({ error: 'Journalist not found' });
    const journalistArticles = articles.filter(a => a.journalistId === journalistId);
    res.json(journalistArticles);
};

export {
    getAllJournalists,
    getJournalistById,
    createJournalist,
    updateJournalist,
    deleteJournalist,
    getArticlesByJournalist
};
