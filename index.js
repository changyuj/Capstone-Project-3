import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

// Array to store blog posts
let posts = [];

// unique ID for each post
let PostIdCounter = 0;

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to parse URL-encoded bodies
app.use(bodyParser.urlencoded({ extended: true }));

// static files from public folder
app.use(express.static("public"));

app.get('/', (req, res) => {
  res.render('index', {
    pageTitle: 'Home Page',
    posts: posts
  });
});

//get new post
app.get('/new-post', (req, res) => {
    res.render('new-post', {
        pagetitle: 'Create a New Post'
    });
})

// Route to display the edit form
app.get('/edit/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    if (post) {
        res.render('edit-post', {
            pageTitle: 'Edit Post',
            post: post
        });
    } else {
        res.status(404).send('Post not found');
    }
});

// Route to handle post deletion
app.get('/delete/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    posts = posts.filter(p => p.id !== postId);
    res.redirect('/');
});

// post to Submit new posts
app.post('/submit', (req, res) => {
    const newPost = {
        id: ++PostIdCounter, //Assign a unique ID to the post
        title: req.body.title,
        content: req.body.content
    };
    posts.push(newPost);
    res.redirect('/');
});

// Route to handle post update
app.post('/update/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.title = req.body.title;
        post.content = req.body.content;
        res.redirect('/');
    } else {
        res.status(404).send('Post not found');
    }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});