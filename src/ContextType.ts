export interface ContextType<T> {
  data: T | null;
  isPending: boolean;
  isFetching?: boolean;
  isError: boolean;
  error: Error | null;
  refetch?: () => void;
}
