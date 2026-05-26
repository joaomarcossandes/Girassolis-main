import { useEffect, useState } from "react";

const API_URL = "http://192.168.2.7:5000";

export function useFeed() {
  const [feedPosts, setFeedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/api/posts/feed`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success) setFeedPosts(json.data);
      })
      .catch((err) => console.error("Erro ao carregar feed:", err))
      .finally(() => setLoading(false));
  }, []);

  return { feedPosts, loading };
}
