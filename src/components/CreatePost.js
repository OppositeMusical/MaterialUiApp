import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

function CreatePost({ user, onSubmit }) {
  const [content, setContent] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');

  const handleSubmit = () => {
    if (content.trim()) {
      const newPost = {
        id: Date.now(),
        author: user.displayName || user.username,
        avatarColor: '#' + Math.floor(Math.random() * 16777215).toString(16),
        content: content,
        tags: tags,
        upvotes: 0,
        downvotes: 0,
        userVote: 0,
        comments: [],
        timestamp: new Date().toISOString(),
      };
      
      onSubmit(newPost);
      setContent('');
      setTags([]);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleDeleteTag = (tagToDelete) => {
    setTags(tags.filter(tag => tag !== tagToDelete));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (tagInput) {
        handleAddTag();
      } else if (content.trim()) {
        handleSubmit();
      }
    }
  };

  return (
    <Card sx={{ mb: 3, maxWidth: 800, mx: 'auto' }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          What's on your mind?
        </Typography>
        <TextField
          fullWidth
          multiline
          rows={3}
          placeholder="Share something with the community..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyPress={handleKeyPress}
          variant="outlined"
          sx={{ mb: 2 }}
        />
        
        <Box sx={{ mb: 2 }}>
          <TextField
            size="small"
            placeholder="Add tags (press Enter)"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddTag();
              }
            }}
            sx={{ mr: 1 }}
          />
          <Button onClick={handleAddTag} variant="outlined" size="small">
            Add Tag
          </Button>
        </Box>

        {tags.length > 0 && (
          <Box sx={{ mb: 2 }}>
            {tags.map((tag, index) => (
              <Chip
                key={index}
                label={`#${tag}`}
                onDelete={() => handleDeleteTag(tag)}
                sx={{ mr: 1, mb: 1 }}
              />
            ))}
          </Box>
        )}

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!content.trim()}
          fullWidth
        >
          Post
        </Button>
      </CardContent>
    </Card>
  );
}

export default CreatePost;
