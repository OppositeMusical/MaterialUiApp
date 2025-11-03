import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import CommentIcon from '@mui/icons-material/Comment';
import ShareIcon from '@mui/icons-material/Share';

function Post({ post, onVote, onComment }) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [localPost, setLocalPost] = useState(post);

  const handleUpvote = () => {
    const newUpvotes = localPost.upvotes + (localPost.userVote === 1 ? -1 : 1);
    const newDownvotes = localPost.userVote === -1 ? localPost.downvotes - 1 : localPost.downvotes;
    const newVote = localPost.userVote === 1 ? 0 : 1;
    
    setLocalPost({
      ...localPost,
      upvotes: newUpvotes,
      downvotes: newDownvotes,
      userVote: newVote,
    });
    
    if (onVote) onVote(post.id, newVote);
  };

  const handleDownvote = () => {
    const newDownvotes = localPost.downvotes + (localPost.userVote === -1 ? -1 : 1);
    const newUpvotes = localPost.userVote === 1 ? localPost.upvotes - 1 : localPost.upvotes;
    const newVote = localPost.userVote === -1 ? 0 : -1;
    
    setLocalPost({
      ...localPost,
      upvotes: newUpvotes,
      downvotes: newDownvotes,
      userVote: newVote,
    });
    
    if (onVote) onVote(post.id, newVote);
  };

  const handleCommentSubmit = () => {
    if (commentText.trim()) {
      const newComment = {
        id: Date.now(),
        author: 'Current User',
        text: commentText,
        timestamp: new Date().toISOString(),
      };
      
      setLocalPost({
        ...localPost,
        comments: [...(localPost.comments || []), newComment],
      });
      
      if (onComment) onComment(post.id, commentText);
      setCommentText('');
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <Card sx={{ mb: 2, maxWidth: 800, mx: 'auto' }}>
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: localPost.avatarColor || '#1976d2' }}>
            {localPost.author.charAt(0).toUpperCase()}
          </Avatar>
        }
        title={localPost.author}
        subheader={formatTimestamp(localPost.timestamp)}
      />
      <CardContent>
        <Typography variant="body1" color="text.primary">
          {localPost.content}
        </Typography>
        {localPost.tags && localPost.tags.length > 0 && (
          <Box sx={{ mt: 2 }}>
            {localPost.tags.map((tag, index) => (
              <Typography
                key={index}
                variant="caption"
                sx={{
                  display: 'inline-block',
                  mr: 1,
                  color: 'primary.main',
                  cursor: 'pointer',
                }}
              >
                #{tag}
              </Typography>
            ))}
          </Box>
        )}
      </CardContent>
      <CardActions disableSpacing>
        <IconButton
          aria-label="upvote"
          onClick={handleUpvote}
          color={localPost.userVote === 1 ? 'primary' : 'default'}
        >
          <ThumbUpIcon />
        </IconButton>
        <Typography variant="body2" sx={{ mr: 2 }}>
          {localPost.upvotes}
        </Typography>

        <IconButton
          aria-label="downvote"
          onClick={handleDownvote}
          color={localPost.userVote === -1 ? 'error' : 'default'}
        >
          <ThumbDownIcon />
        </IconButton>
        <Typography variant="body2" sx={{ mr: 2 }}>
          {localPost.downvotes}
        </Typography>

        <IconButton
          aria-label="comment"
          onClick={() => setShowComments(!showComments)}
        >
          <CommentIcon />
        </IconButton>
        <Typography variant="body2" sx={{ mr: 2 }}>
          {localPost.comments?.length || 0}
        </Typography>

        <IconButton aria-label="share">
          <ShareIcon />
        </IconButton>
      </CardActions>

      <Collapse in={showComments} timeout="auto" unmountOnExit>
        <Divider />
        <CardContent>
          <Box sx={{ mb: 2 }}>
            <TextField
              fullWidth
              multiline
              rows={2}
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              variant="outlined"
              size="small"
            />
            <Button
              variant="contained"
              onClick={handleCommentSubmit}
              sx={{ mt: 1 }}
              disabled={!commentText.trim()}
            >
              Comment
            </Button>
          </Box>

          {localPost.comments && localPost.comments.length > 0 && (
            <Box>
              <Typography variant="h6" gutterBottom>
                Comments
              </Typography>
              {localPost.comments.map((comment) => (
                <Box key={comment.id} sx={{ mb: 2, p: 1, bgcolor: 'grey.100', borderRadius: 1 }}>
                  <Typography variant="subtitle2" color="primary">
                    {comment.author}
                  </Typography>
                  <Typography variant="body2">{comment.text}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatTimestamp(comment.timestamp)}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}
        </CardContent>
      </Collapse>
    </Card>
  );
}

export default Post;
