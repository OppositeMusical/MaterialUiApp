import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Avatar,
  Button,
  Divider,
  Stack,
} from "@mui/material";
import { auth, db } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import PostCard from "../components/PostCard";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) window.location.href = "/";
      else setUser(u);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "posts"), where("user", "==", user.email));
    const unsub = onSnapshot(q, (snapshot) =>
      setPosts(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    return () => unsub();
  }, [user]);

  if (!user) return null;

  return (
    <Container sx={{ mt: 4 }}>
      <Stack spacing={2} alignItems="center">
        <Avatar src={user.photoURL} sx={{ width: 80, height: 80 }} />
        <Typography variant="h6">{user.displayName || user.email}</Typography>
        <Button variant="outlined" onClick={() => signOut(auth)}>
          Log Out
        </Button>
      </Stack>
      <Divider sx={{ my: 3 }} />
      <Typography variant="h6" gutterBottom>
        Your Posts
      </Typography>
      {posts.map((p) => (
        <PostCard key={p.id} post={p} currentUser={user} />
      ))}
    </Container>
  );
}
