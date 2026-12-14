import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
export function ContentError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="site-container py-24 text-center">
      <h1 className="font-display text-4xl text-primary">Content could not be loaded</h1>
      <p className="my-5">Please try again.</p>
      <Button
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </div>
  );
}
export function ContentNotFound() {
  return (
    <div className="site-container py-24 text-center">
      <h1 className="font-display text-4xl text-primary">This story is not available</h1>
      <Link to="/news" className="text-link mt-6">
        All news
      </Link>
    </div>
  );
}
