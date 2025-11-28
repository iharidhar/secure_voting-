import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Vote as VoteIcon, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { initializeDemoData } from "@/lib/storage";

const Home = () => {
  useEffect(() => {
    initializeDemoData();
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-primary text-primary-foreground py-4 shadow-lg">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="text-left">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">Secure Ballot</h1>
            <p className="text-sm text-gray-300">A New Era of Digital Democracy</p>
          </div>
          <Link to="/admin">
            <Button variant="secondary">
              <User className="h-5 w-5 mr-2" />
              Admin
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: How to Vote */}
          <Card className="lg:col-span-3 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/30 shadow-md">
            <CardHeader>
              <CardTitle className="text-2xl font-extrabold text-gray-900 dark:text-white">How to Vote</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4 p-3 bg-gray-50/80 dark:bg-background/70 rounded-lg border border-gray-100 dark:border-gray-800">
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl">1</div>
                <p className="text-lg text-gray-800 dark:text-foreground">Go to the <span className="font-semibold text-gray-900 dark:text-white">Voting Page</span>.</p>
              </div>
              <div className="flex items-start gap-4 p-3 bg-gray-50/80 dark:bg-background/70 rounded-lg border border-gray-100 dark:border-gray-800">
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl">2</div>
                <p className="text-lg text-gray-800 dark:text-foreground">Enter your <span className="font-semibold text-gray-900 dark:text-white">Voter ID</span>.</p>
              </div>
              <div className="flex items-start gap-4 p-3 bg-gray-50/80 dark:bg-background/70 rounded-lg border border-gray-100 dark:border-gray-800">
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl">3</div>
                <p className="text-lg text-gray-800 dark:text-foreground">Complete <span className="font-semibold text-gray-900 dark:text-white">biometric verification</span>.</p>
              </div>
              <div className="flex items-start gap-4 p-3 bg-gray-50/80 dark:bg-background/70 rounded-lg border border-gray-100 dark:border-gray-800">
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-xl">4</div>
                <p className="text-lg text-gray-800 dark:text-foreground">Select your <span className="font-semibold text-gray-900 dark:text-white">preferred candidate</span> and submit your vote.</p>
              </div>
            </CardContent>
          </Card>

          {/* Center Column: Main Actions */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <Card className="bg-gradient-to-br from-primary/5 to-primary/20 border-primary/40 shadow-lg transform transition-all hover:shadow-xl hover:-translate-y-1">
              <CardHeader className="pb-3">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <VoteIcon className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-4xl font-bold text-center text-primary">Cast Your Vote</CardTitle>
                <CardDescription className="text-lg text-center">Begin the secure voting process</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <Link to="/vote">
                  <Button className="w-full py-6 text-lg font-semibold" size="lg">
                    Go to Voting Page
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-secondary/5 to-secondary/20 border-secondary/40 shadow-lg transform transition-all hover:shadow-xl hover:-translate-y-1">
              <CardHeader className="pb-3">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-secondary/10">
                    <CheckCircle2 className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-4xl font-bold text-center text-primary">Verify Your Vote</CardTitle>
                <CardDescription className="text-lg text-center">Check if your vote was recorded correctly</CardDescription>
              </CardHeader>
              <CardContent className="pt-2">
                <Link to="/verify">
                  <Button className="w-full py-6 text-lg font-semibold" variant="secondary" size="lg">
                    Go to Verification
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: How to Verify */}
          <Card className="lg:col-span-3 bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/30 shadow-md">
            <CardHeader>
              <CardTitle className="text-2xl font-extrabold text-gray-900 dark:text-white">How to Verify</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4 p-3 bg-gray-50/80 dark:bg-background/70 rounded-lg border border-gray-100 dark:border-gray-800">
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-bold text-xl">1</div>
                <p className="text-lg text-gray-800 dark:text-foreground">Go to the <span className="font-semibold text-gray-900 dark:text-white">Verification Page</span>.</p>
              </div>
              <div className="flex items-start gap-4 p-3 bg-gray-50/80 dark:bg-background/70 rounded-lg border border-gray-100 dark:border-gray-800">
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-bold text-xl">2</div>
                <p className="text-lg text-gray-800 dark:text-foreground">Enter your <span className="font-semibold text-gray-900 dark:text-white">QR Code or ID</span>.</p>
              </div>
              <div className="flex items-start gap-4 p-3 bg-gray-50/80 dark:bg-background/70 rounded-lg border border-gray-100 dark:border-gray-800">
                <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground font-bold text-xl">3</div>
                <p className="text-lg text-gray-800 dark:text-foreground">Check the <span className="font-semibold text-gray-900 dark:text-white">status</span> of your vote.</p>
              </div>
            </CardContent>
          </Card>
        </main>
    </div>
  );
};

export default Home;
