import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import { db, storage } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function CreatePostModal({ open, onClose, user }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);

  const handlePost = async () => {
    if (!text.trim() && !image) return;

    let imageUrl = "";
    if (image) {
      const imageRef = ref(storage, `posts/${Date.now()}_${image.name}`);
      await uploadBytes(imageRef, image);
      imageUrl = await getDownloadURL(imageRef);
    }

    await addDoc(collection(db, "posts"), {
      user: user.displayName || user.email,
      userPhoto: user.photoURL || "",
      text,
      image: imageUrl,
      timestamp: serverTimestamp(),
    });

    setText("");
    setImage(null);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Create a Post</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          multiline
          rows={3}
          placeholder="What's the tea? ☕"
          variant="outlined"
          sx={{ mt: 2 }}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button variant="contained" component="label" sx={{ mt: 2 }}>
          Upload Image
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />
        </Button>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handlePost}>
          Post
        </Button>
      </DialogActions>
    </Dialog>
  );
}
