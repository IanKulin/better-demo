import express from 'express';
const app = express();

app.set('view engine', 'ejs');
app.set('views', './views');

app.get('/', (req, res) => res.redirect('/page1'));

app.get('/page1', (req, res) => {
  res.render('page1');
});

app.get('/page2', (req, res) => {
  res.render('page2');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
