import { QueryClient } from "@tanstack/react-query";

// Shared by the root QueryClientProvider; the client-only app currently uses it for future cache-backed features.
export const queryClient = new QueryClient();
