import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Post from '../components/Post';

const trendingTags = [
  { tag: 'campus', count: 234 },
  { tag: 'study', count: 189 },
  { tag: 'finals', count: 156 },
  { tag: 'sports', count: 143 },
  { tag: 'housing', count: 98 },
  { tag: 'events', count: 87 },
  { tag: 'food', count: 76 },
  { tag: 'clubs', count: 65 },
];

const explorePosts = [
  {
    id: 501,
    author: 'Anonymous Eagle',
    avatarColor: '#795548',
    content: 'Pro tip: The engineering lab has free coffee and snacks during finals week!',
    tags: ['tips', 'campus', 'finals'],
    upvotes: 87,
    downvotes: 2,
    userVote: 0,
    comments: [
      {
        id: 5001,
        author: 'Coffee Addict',
        text: 'This is amazing! Thanks for sharing!',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
    ],
    timestamp: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 502,
    author: 'Anonymous Dolphin',
    avatarColor: '#00bcd4',
    content: 'Starting a study group for Chemistry 101. Anyone interested?',
    tags: ['study', 'chemistry', 'studygroup'],
    upvotes: 34,
    downvotes: 1,
    userVote: 0,
    comments: [],
    timestamp: new Date(Date.now() - 10800000).toISOString(),
  },
  {
    id: 503,
    author: 'Anonymous Wolf',
    avatarColor: '#607d8b',
    content: 'The new cafeteria menu is actually pretty good! Finally some variety!',
    tags: ['food', 'campus', 'cafeteria'],
    upvotes: 56,
    downvotes: 8,
    userVote: 0,
    comments: [
      {
        id: 5031,
        author: 'Food Critic',
        text: 'Really? I tried it yesterday and was disappointed.',
        timestamp: new Date(Date.now() - 14400000).toISOString(),
      },
      {
        id: 5032,
        author: 'Anonymous Dolphin',
        text: 'The pasta station is the best!',
        timestamp: new Date(Date.now() - 12600000).toISOString(),
      },
    ],
    timestamp: new Date(Date.now() - 18000000).toISOString(),
  },
];

function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState(null);
  const [posts, setPosts] = useState(explorePosts);

  const handleTagClick = (tag) => {
    setSelectedTag(tag === selectedTag ? null : tag);
  };

  const handleSearch = (event) => {
    const query = event.target.value;
    setSearchQuery(query);
    
    if (query.trim() === '' && !selectedTag) {
      setPosts(explorePosts);
      return;
    }

    const filtered = explorePosts.filter((post) => {
      const matchesSearch = query.trim() === '' || 
        post.content.toLowerCase().includes(query.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()));
      
      const matchesTag = !selectedTag || post.tags.includes(selectedTag);
      
      return matchesSearch && matchesTag;
    });

    setPosts(filtered);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 4 }}>
        Explore
      </Typography>

      <Box sx={{ mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search posts, tags, or topics..."
          value={searchQuery}
          onChange={handleSearch}
          variant="outlined"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Trending Tags
        </Typography>
        <Grid container spacing={1}>
          {trendingTags.map((item) => (
            <Grid item key={item.tag}>
              <Chip
                label={`#${item.tag} (${item.count})`}
                onClick={() => handleTagClick(item.tag)}
                color={selectedTag === item.tag ? 'primary' : 'default'}
                variant={selectedTag === item.tag ? 'filled' : 'outlined'}
                sx={{ cursor: 'pointer' }}
              />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box>
        <Typography variant="h6" gutterBottom>
          {selectedTag ? `Posts tagged with #${selectedTag}` : 'Popular Posts'}
        </Typography>
        {posts.length > 0 ? (
          posts.map((post) => <Post key={post.id} post={post} />)
        ) : (
          <Typography variant="body1" color="text.secondary" align="center" sx={{ mt: 4 }}>
            No posts found. Try a different search or tag.
          </Typography>
        )}
      </Box>
    </Container>
  );
}

export default Explore;
