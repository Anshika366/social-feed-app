import { useState, useCallback, Suspense, lazy } from "react";
import { useLoaderData, Form, useSubmit } from "react-router-dom";
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { fetchPosts, likePostApi } from "../services/api";
import { PostCard } from "../components/PostCard";
import ReplyModal from "../components/ReplyModal";

const LazyTrendingSidebar = lazy(() => import("../components/TrendingSidebar"));

export default function FeedPage() {
  const user = useLoaderData();
  const queryClient = useQueryClient();
  const submit = useSubmit();
  const [activeReplyPost, setActiveReplyPost] = useState(null);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ["posts"],
      queryFn: fetchPosts,
      initialPageParam: 0,
      getNextPageParam: (lastPage) => {
        const nextSkip = lastPage.skip + lastPage.posts.length;
        return nextSkip < lastPage.total ? nextSkip : undefined;
      },
    });

  const likeMutation = useMutation({
    mutationFn: likePostApi,
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });
      const previousData = queryClient.getQueryData(["posts"]);

      queryClient.setQueryData(["posts"], (old) => {
        if (!old) return old;
        return {
          ...old,
          pages: old.pages.map((page) => ({
            ...page,
            posts: page.posts.map((post) => {
              if (post.id === postId) {
                return {
                  ...post,
                  reactions: {
                    ...post.reactions,
                    likes: (post.reactions.likes || 0) + 1,
                  },
                };
              }
              return post;
            }),
          })),
        };
      });

      return { previousData };
    },
    onError: (err, variables, context) => {
      if (context && context.previousData) {
        queryClient.setQueryData(["posts"], context.previousData);
      }
    },
  });

  const handleLike = useCallback(
    (id) => {
      likeMutation.mutate(id);
    },
    [likeMutation],
  );

  const handleReplyClick = useCallback((post) => {
    setActiveReplyPost(post);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    if (form.body.value.trim() === "") {
      alert("Please enter some text!");
      return;
    }

    submit(form, { method: "post" });
    form.reset();
  };

  const postList = [];
  if (data && data.pages) {
    for (let i = 0; i < data.pages.length; i++) {
      postList.push(...data.pages[i].posts);
    }
  }

  return (
    <div className="feed-layout">
      <div>
        <div className="profile-card" style={{ border: "1px solid #cbd5e1" }}>
          <img src={user.image} alt="user" className="profile-img" />
          <div>
            <h2 className="profile-name">
              {user.firstName} {user.lastName}
            </h2>
            <p className="profile-status">Contributor Account</p>
          </div>
        </div>

        <Form onSubmit={handleSubmit} className="form-card">
          <textarea
            name="body"
            required
            placeholder="What's on your mind today?"
            className="form-textarea"
          />
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Submit Post
            </button>
          </div>
        </Form>

        <div>
          {postList.map((item) => (
            <PostCard
              key={item.id}
              post={item}
              onLike={handleLike}
              onReplyClick={handleReplyClick}
            />
          ))}
        </div>

        {hasNextPage && (
          <div className="load-more-container" style={{ margin: "20px" }}>
            <button
              onClick={() => fetchNextPage()}
              disabled={isFetchingNextPage}
              className="btn-secondary"
            >
              {isFetchingNextPage ? "Loading..." : "Load More"}
            </button>
          </div>
        )}
      </div>

      <div>
        <Suspense fallback={<div>Loading sidebar data...</div>}>
          <LazyTrendingSidebar />
        </Suspense>
      </div>

      <ReplyModal
        isOpen={activeReplyPost !== null}
        onClose={() => setActiveReplyPost(null)}
        postTitle={activeReplyPost ? activeReplyPost.title : ""}
      />
    </div>
  );
}
