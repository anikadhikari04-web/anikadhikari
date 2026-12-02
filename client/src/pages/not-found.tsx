import { Link } from "wouter";
import { AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4 pt-24">
      <Card className="w-full max-w-md mx-auto border-white/10 bg-card/60 backdrop-blur-md">
        <CardContent className="pt-6">
          <div className="flex items-center mb-4 gap-2.5">
            <AlertCircle className="h-7 w-7 text-destructive shrink-0" />
            <h1 className="text-2xl font-bold text-white">404 Page Not Found</h1>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            The page you are looking for does not exist or has been moved.
          </p>

          <div className="mt-8">
            <Link href="/" className="btn-premium w-full text-center">
              Return Home
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
