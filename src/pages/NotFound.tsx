import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout } from "@/components/Layout";

export default function NotFound() {
  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container-page">
          <div className="max-w-md mx-auto text-center space-y-6">
            <div className="card-elevated animate-scale-in space-y-5">
              <h1 className="font-serif text-6xl sm:text-7xl font-bold bg-gradient-to-br from-primary to-primary-dark bg-clip-text text-transparent">404</h1>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                Page Not Found
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Sorry, the page you're looking for doesn't exist or has been moved.
              </p>
              <Button asChild size="default" className="bg-primary hover:bg-primary-dark text-primary-foreground font-medium">
                <Link to="/">
                  <Home className="mr-1.5 h-4 w-4" />
                  Back to Home
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
