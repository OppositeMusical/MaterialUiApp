import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Avatar,
  Stack,
} from "@mui/material";
import { db } from "../firebase";
import { doc, updateDoc, arrayUnion, serverTimestamp } from "firebase/firestore";

export default function CommentDialog({ open, onClose, post, currentUser }) {
  const [comment, setComment] = useState("");

  const handleComment = async () => {
    if (!comment.trim()) return;
    const ref = doc(db, "posts", post.id);
    await updateDoc(ref, {
      comments: arrayUnion({
        text: comment,
        user: currentUser.displayName || currentUser.email,
        userPhoto: currentUser.photoURL || "",
        timestamp: serverTimestamp(),
      }),
    });
    setComment("");
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Comments</DialogTitle>
      <DialogContent>
        <List>
          {(post.comments || []).map((c, i) => (
            <ListItem key={i} alignItems="flex-start">
              <Avatar src={c.userPhoto} sx={{ mr: 1 }}>
                {c.user[0]}
              </Avatar>
              <ListItemText
                primary={c.user}
                secondary={
                  <>
                    {c.text}
                    <br />
                    {c.timestamp?.toDate
                      ? c.timestamp.toDate().toLocaleString()
                      : ""}
                  </>
                }
              />
            </ListItem>
          ))}
        </List>
        <Stack direction="row" spacing={1} mt={2}>
          <TextField
            fullWidth
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button variant="contained" onClick={handleComment}>
            Send
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
