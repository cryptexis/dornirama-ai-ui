import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Folder, Image, Palette } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-3xl text-center space-y-8">
        <h1 className="text-5xl font-bold tracking-tight">
          Welcome to Dornirama
        </h1>
        <p className="text-xl text-muted-foreground">
          Your AI-powered platform for door and garage design projects
        </p>

        <div className="flex gap-4 justify-center pt-8">
          <Link href="/projects">
            <Button size="lg" className="gap-2">
              View Projects <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
          <div className="p-6 border rounded-lg">
            <Folder className="h-12 w-12 mb-4 text-primary" />
            <h3 className="text-lg font-semibold mb-2">Manage Projects</h3>
            <p className="text-sm text-muted-foreground">
              Organize and track all your door and garage design projects
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <Image className="h-12 w-12 mb-4 text-primary" />
            <h3 className="text-lg font-semibold mb-2">AI Generation</h3>
            <p className="text-sm text-muted-foreground">
              Use AI to generate realistic door and garage installations
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <Palette className="h-12 w-12 mb-4 text-primary" />
            <h3 className="text-lg font-semibold mb-2">Customize Designs</h3>
            <p className="text-sm text-muted-foreground">
              Modify and personalize designs with custom prompts
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
