require("dotenv").config();
const express = require("express");
const cors = require("cors");

const server = express();
const serverPort = process.env.PORT || 3000;

server.use(express.json());
server.use(cors());

const blogEntries = [
  {
    id: 1,
    title: "First Post",
    content: "This is the content of the first post.",
  },
  {
    id: 2,
    title: "Second Post",
    content: "This is the content of the second post.",
  },
  {
    id: 3,
    title: "Third Post",
    content: "This is the content of the third post.",
  },
];

server.get("/", (request, response) => {
  response.send("Welcome to the Posts API!");
});

server.get("/about", (request, response) => {
  response.send("Welcome to the Posts API About Page!");
});

server.get("/post", (request, response) => {
  const { id: postId } = request.query;
  
  if (postId) {
    const foundEntry = blogEntries.find((entry) => entry.id === Number(postId));
    if (!foundEntry) {
      return response.status(404).send("Post not found");
    }
    return response.json(foundEntry);
  }
  
  response.json(blogEntries);
});

server.post("/post", (request, response) => {
  const { title: postTitle, content: postContent } = request.body;
  
  if (!postTitle || !postContent) {
    return response.status(400).send("Title and content are required");
  }
  
  const createdEntry = {
    id: blogEntries.length + 1,
    title: postTitle,
    content: postContent,
  };
  
  blogEntries.push(createdEntry);
  response.status(201).json({
    message: "Post created successfully",
    post: createdEntry,
  });
});

server.use((request, response) => {
  response.status(404).send("Route not found");
});

server.listen(serverPort, () => {
  console.log(`Server is running on port ${serverPort}`);
});