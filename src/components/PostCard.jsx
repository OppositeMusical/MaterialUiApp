import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardMedia,
  Typography,
  Avatar,
  IconButton,
  CardActions,
  Badge,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import CommentDialog from "./CommentDialog";
import { db } from "../firebase";
import { doc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";

export default function PostCard({ post, currentUser }) {
  const [openComments, setOpenComments] = useState(false);
  const liked = post.likes?.includes(currentUser?.uid);

  const handleLike = async () => {
    const ref = doc(db, "posts", post.id);
    await updateDoc(ref, {
      likes: liked
        ? arrayRemove(currentUser.uid)
        : arrayUnion(currentUser.uid),
    });
  };

  return (
    <>
      <Card sx={{ mb: 2, borderRadius: 3 }}>
        <CardHeader
          avatar={<Avatar src={post.userPhoto}>{post.user[0]}</Avatar>}
          title={post.user}
          subheader={
            post.timestamp?.toDate
              ? post.timestamp.toDate().toLocaleString()
              : "Just now"
          }
        />
        {post.image && (
          <CardMedia
            component="img"
            height="200"
            image={post.image}
            alt="post"
          />
        )}
        <CardContent>
          <Typography variant="body1">{post.text}</Typography>
        </CardContent>
        <CardActions disableSpacing>
          <IconButton onClick={handleLike} color={liked ? "error" : "default"}>
            <Badge badgeContent={post.likes?.length || 0} color="error">
              <FavoriteIcon />
            </Badge>
          </IconButton>
          <IconButton onClick={() => setOpenComments(true)}>
            <Badge badgeContent={post.comments?.length || 0} color="primary">
              <ChatBubbleIcon />
            </Badge>
          </IconButton>
        </CardActions>
      </Card>

      <CommentDialog
        open={openComments}
        onClose={() => setOpenComments(false)}
        post={post}
        currentUser={currentUser}
      />
    </>
  );
}

