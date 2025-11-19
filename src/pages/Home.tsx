import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Shield, Vote, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { initializeDemoData } from "@/lib/storage";

const Home = () => {
  useEffect(() => {
    initializeDemoData();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center">
              <Vote className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Secure Voting System</h1>
              <p className="text-sm text-muted-foreground">Blockchain-Powered Electronic Voting</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">
            Democracy Secured by Technology
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the future of voting with biometric verification, blockchain security, and complete anonymity.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader>
              <Shield className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Secure Voting</CardTitle>
              <CardDescription>
                Biometric verification and blockchain ensure your vote is secure and tamper-proof.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CheckCircle2 className="h-10 w-10 text-success mb-2" />
              <CardTitle>Vote Verification</CardTitle>
              <CardDescription>
                Verify your vote was recorded while maintaining complete anonymity.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-10 w-10 text-secondary mb-2" />
              <CardTitle>Duplicate Prevention</CardTitle>
              <CardDescription>
                Advanced system prevents double voting and ensures election integrity.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <BarChart3 className="h-10 w-10 text-accent mb-2" />
              <CardTitle>Real-time Stats</CardTitle>
              <CardDescription>
                Electoral officers can monitor voting progress with live statistics.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-primary">Cast Your Vote</CardTitle>
              <CardDescription>
                Use your voter ID and biometric to securely cast your ballot.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/vote">
                <Button className="w-full" variant="default">
                  Go to Voting Page
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-success/20">
            <CardHeader>
              <CardTitle className="text-success">Verify Your Vote</CardTitle>
              <CardDescription>
                Check if your vote was recorded successfully using your unique ID.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/verify">
                <Button className="w-full" variant="outline">
                  Go to Verification Page
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle className="text-accent">Admin Dashboard</CardTitle>
              <CardDescription>
                Electoral officers can view statistics and manage the election.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/admin">
                <Button className="w-full" variant="outline">
                  Admin Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16 p-6 bg-muted rounded-lg max-w-3xl mx-auto">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Demo System Information</h3>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• <strong>Total Voters:</strong> 20 pre-registered voters (VOTER0001 to VOTER0020)</p>
            <p>• <strong>Biometrics:</strong> Odd voters use "fingerprint123", even voters use "fingerprint456"</p>
            <p>• <strong>Admin Login:</strong> Username: electoral_officer | Password: admin123</p>
            <p>• <strong>Storage:</strong> All data stored locally in browser (localStorage)</p>
          </div>
        </div>
      </main>

      <footer className="border-t mt-12 py-6 bg-card">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 Secure Voting System. Powered by Blockchain Technology.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
