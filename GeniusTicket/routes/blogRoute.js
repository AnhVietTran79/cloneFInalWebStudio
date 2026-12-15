const express = require('express');
const post_route = express.Router();
const session = require('express-session');
const config = require('../config/config');
post_route.use(session({ secret: config.sessionSecret}));

const auth = require('../middleware/auth');

post_route.use(express.static('public'));

const blogController = require('../controllers/blogController');

// Route for loading all posts
post_route.get('/', auth.isActive, blogController.loadBlog);

// Route for loading the user's posts
post_route.get('/myposts', auth.isActive, blogController.loadMyposts);

post_route.post('/archive-post', auth.isActive, blogController.archivePost);

post_route.get('/archivedposts', auth.isLogin, auth.isActive, blogController.loadArchivedPosts);

// Route for loading a single post by ID
post_route.get('/:id', auth.isActive, blogController.loadPost);

// Route for adding a comment
post_route.post('/add-comment', auth.isActive, blogController.addComment);

module.exports = post_route;

