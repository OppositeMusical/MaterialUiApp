import React, { useState } from 'react';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import Post from '../components/Post';

function Profile({ user }) {
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState(user.displayName);
  const [bio, setBio] = useState(user.bio);

  // Sample user posts
  const userPosts = [
    {
      id: 101,
      author: user.displayName,
      avatarColor: '#1976d2',
      content: 'This is my first post on SideChat! Excited to be part of this community.',
      tags: ['introduction', 'hello'],
      upvotes: 15,
      downvotes: 0,
      userVote: 0,
      comments: [
        {
          id: 1001,
          author: 'Welcome Bot',
          text: 'Welcome to SideChat!',
          timestamp: new Date(Date.now() - 86400000).toISOString(),
        },
      ],
      timestamp: new Date(Date.now() - 172800000).toISOString(),
    },
    {
      id: 102,
      author: user.displayName,
      avatarColor: '#1976d2',
      content: 'Does anyone have recommendations for good study spots on campus?',
      tags: ['study', 'campus'],
      upvotes: 8,
      downvotes: 1,
      userVote: 0,
      comments: [],
      timestamp: new Date(Date.now() - 259200000).toISOString(),
    },
  ];

  const handleSave = () => {
    // In a real app, this would update the backend
    console.log('Profile updated:', { displayName, bio });
    setIsEditing(false);
  };

  const stats = {
    posts: userPosts.length,
    upvotes: userPosts.reduce((sum, post) => sum + post.upvotes, 0),
    comments: userPosts.reduce((sum, post) => sum + (post.comments?.length || 0), 0),
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: 'primary.main',
                fontSize: '2rem',
                mr: 3,
              }}
            >
              {user.displayName.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              {isEditing ? (
                <TextField
                  fullWidth
                  label="Display Name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  variant="outlined"
                  size="small"
                  sx={{ mb: 1 }}
                />
              ) : (
                <Typography variant="h5" gutterBottom>
                  {displayName}
                </Typography>
              )}
              <Typography variant="body2" color="text.secondary">
                @{user.username}
              </Typography>
            </Box>
            <Button
              variant={isEditing ? 'contained' : 'outlined'}
              startIcon={isEditing ? <SaveIcon /> : <EditIcon />}
              onClick={isEditing ? handleSave : () => setIsEditing(true)}
            >
              {isEditing ? 'Save' : 'Edit Profile'}
            </Button>
          </Box>

          {isEditing ? (
            <TextField
              fullWidth
              label="Bio"
              multiline
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              variant="outlined"
              sx={{ mb: 2 }}
            />
          ) : (
            <Typography variant="body1" sx={{ mb: 3 }}>
              {bio}
            </Typography>
          )}

          <Divider sx={{ my: 2 }} />

          <Grid container spacing={3}>
            <Grid item xs={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" color="primary">
                  {stats.posts}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Posts
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" color="primary">
                  {stats.upvotes}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Upvotes
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h5" color="primary">
                  {stats.comments}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Comments
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
        My Posts
      </Typography>

      {userPosts.map((post) => (
        <Post key={post.id} post={post} />
      ))}

      {userPosts.length === 0 && (
        <Card>
          <CardContent>
            <Typography variant="body1" color="text.secondary" align="center">
              You haven't posted anything yet. Start sharing your thoughts!
            </Typography>
          </CardContent>
        </Card>
      )}
    </Container>
  );
}

export default Profile;
