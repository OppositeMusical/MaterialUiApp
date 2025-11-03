import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Fab,
  Avatar,
  CircularProgress,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import PostCard from "../components/PostCard";
import CreatePostModal from "../components/CreatePostModal";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Listen for auth changes
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) window.location.href = "/";
      else setUser(currentUser);
    });
    return () => unsub();
  }, []);

  // Listen for real-time Firestore updates
  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("timestamp", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setPosts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  if (!user) return <CircularProgress sx={{ mt: 10, ml: "50%" }} />;

  return (
    <>
      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Tea Feed ☕
          </Typography>
          <Avatar 
          src={user.photoURL || ""}
          sx={{ cursor: "pointer"}}
          onClick={() => (window.location.href = "/profile")} />
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 3, mb: 10 }}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} currentUser={user}/>
        ))}
      </Container>

      <Fab
        color="primary"
        sx={{ position: "fixed", bottom: 24, right: 24 }}
        onClick={() => setOpen(true)}
      >
        <AddIcon />
      </Fab>

      <CreatePostModal
        open={open}
        onClose={() => setOpen(false)}
        user={user}
      />
    </>
  );
}
