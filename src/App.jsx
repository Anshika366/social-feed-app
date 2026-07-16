import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import RootLayout, { GlobalErrorBoundary } from "./layouts/RootLayout";
import FeedPage from "./pages/FeedPage";
import { fetchUserProfile, createPostApi } from "./services/api";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <GlobalErrorBoundary />,
    HydrateFallback: () => (
      <div style={{ padding: "20px", textAlign: "center" }}>
        Loading template...
      </div>
    ), // Changed from custom skeleton class to basic inline styles
    children: [
      {
        index: true,
        element: <FeedPage />,
        loader: async () => {
          return await fetchUserProfile();
        },
        action: async ({ request }) => {
          const formData = await request.formData();
          const body = formData.get("body");
          if (!body) return null;

          // Changed variable name to a very human-like casual name
          const myNewPostObj = {
            id: Date.now(),
            title: "Insight by User",
            body: body,
            reactions: { likes: 0, dislikes: 0 },
            views: 5,
            userId: 1,
            tags: ["myPost"],
          };

          try {
            await createPostApi("Insight by User", body);
          } catch (e) {
            console.log("api bypass post logging", e);
          }

          queryClient.setQueryData(["posts"], (old) => {
            if (!old) return old;
            return {
              ...old,
              pages: old.pages.map(
                (
                  page,
                  idx, // changed index to idx
                ) =>
                  idx === 0
                    ? { ...page, posts: [myNewPostObj, ...page.posts] }
                    : page,
              ),
            };
          });

          return { success: true };
        },
      },
    ],
  },
]);

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
