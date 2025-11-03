import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CreatePost from '../components/CreatePost';
import Post from '../components/Post';

// Sample initial posts
const initialPosts = [
  {
    id: 1,
    author: 'Anonymous Cat',
    avatarColor: '#9c27b0',
    content: 'Just finished my final exams! Feeling relieved and ready for summer break 🎉',
    tags: ['college', 'finals', 'summer'],
    upvotes: 42,
    downvotes: 2,
    userVote: 0,
    comments: [
      {
        id: 101,
        author: 'Study Buddy',
        text: 'Congrats! What was your hardest exam?',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: 102,
        author: 'Anonymous Dog',
        text: 'Same here! Time to relax!',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
      },
    ],
    timestamp: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 2,
    author: 'Anonymous Fox',
    avatarColor: '#ff5722',
    content: 'Does anyone know a good coffee shop near campus for studying? Looking for somewhere quiet with good wifi.',
    tags: ['coffee', 'study', 'campus'],
    upvotes: 28,
    downvotes: 1,
    userVote: 0,
    comments: [
      {
        id: 201,
        author: 'Coffee Lover',
        text: 'Try Java House on Main Street! Great atmosphere.',
        timestamp: new Date(Date.now() - 5400000).toISOString(),
      },
    ],
    timestamp: new Date(Date.now() - 10800000).toISOString(),
  },
  {
    id: 3,
    author: 'Anonymous Bear',
    avatarColor: '#4caf50',
    content: 'Who else is excited for the basketball game tonight? Let\'s go team! 🏀',
    tags: ['sports', 'basketball', 'college'],
    upvotes: 67,
    downvotes: 5,
    userVote: 0,
    comments: [],
    timestamp: new Date(Date.now() - 14400000).toISOString(),
  },
  {
    id: 4,
    author: 'Anonymous Owl',
    avatarColor: '#2196f3',
    content: 'PSA: The library will be open 24/7 starting next week for finals. Make sure to reserve your study rooms early!',
    tags: ['library', 'finals', 'announcement'],
    upvotes: 103,
    downvotes: 3,
    userVote: 0,
    comments: [
      {
        id: 401,
        author: 'Bookworm',
        text: 'Thanks for the heads up!',
        timestamp: new Date(Date.now() - 18000000).toISOString(),
      },
      {
        id: 402,
        author: 'Night Studier',
        text: 'Finally! I love studying late at night.',
        timestamp: new Date(Date.now() - 16200000).toISOString(),
      },
    ],
    timestamp: new Date(Date.now() - 21600000).toISOString(),
  },
  {
    id: 5,
    author: 'Anonymous Penguin',
    avatarColor: '#ff9800',
    content: 'Looking for a roommate for next semester! Clean, quiet, and love to cook. DM me if interested!',
    tags: ['roommate', 'housing', 'campus'],
    upvotes: 15,
    downvotes: 0,
    userVote: 0,
    comments: [],
    timestamp: new Date(Date.now() - 28800000).toISOString(),
  },
];

function Home({ user }) {
  const [posts, setPosts] = useState(initialPosts);

  const handleNewPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleVote = (postId, voteValue) => {
    // In a real app, this would update the backend
    console.log(`Post ${postId} voted: ${voteValue}`);
  };

  const handleComment = (postId, commentText) => {
    // In a real app, this would update the backend
    console.log(`Comment on post ${postId}: ${commentText}`);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 4 }}>
        Feed
      </Typography>

      <CreatePost user={user} onSubmit={handleNewPost} />

      <Box sx={{ mt: 3 }}>
        {posts.map((post) => (
          <Post
            key={post.id}
            post={post}
            onVote={handleVote}
            onComment={handleComment}
          />
        ))}
      </Box>
    </Container>
  );
}

export default Home;
