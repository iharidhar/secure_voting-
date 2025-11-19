import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { BarChart3, Users, CheckCircle2, Clock, Key, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { verifyAdmin, getVotingStats, saveSecretCode } from "@/lib/storage";

const AdminPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [stats, setStats] = useState({
    totalVoters: 0,
    votesCast: 0,
    remainingVoters: 0,
    turnoutPercentage: 0,
  });

  useEffect(() => {
    if (isLoggedIn) {
      updateStats();
      const interval = setInterval(updateStats, 3000);
      return () => clearInterval(interval);
    }
  }, [isLoggedIn]);

  const updateStats = () => {
    setStats(getVotingStats());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (verifyAdmin(username, password)) {
      setIsLoggedIn(true);
      toast.success("Login Successful", {
        description: "Welcome to the Admin Dashboard"
      });
    } else {
      toast.error("Login Failed", {
        description: "Invalid username or password"
      });
    }
  };

  const handleGenerateSecretCode = () => {
    const code = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    saveSecretCode(code);
    
    toast.success("Secret Code Generated", {
      description: `Code: ${code}`,
      duration: 10000,
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-accent flex items-center justify-center">
                <BarChart3 className="h-7 w-7 text-accent-foreground" />
              </div>
              <div>
                <CardTitle className="text-2xl">Admin Login</CardTitle>
                <CardDescription>Electoral Officer Access</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-xs text-muted-foreground">
                  Demo Login:<br />
                  Username: <span className="font-mono">electoral_officer</span><br />
                  Password: <span className="font-mono">admin123</span>
                </p>
              </div>
              <Button type="submit" className="w-full">
                Login to Dashboard
              </Button>
              <Link to="/">
                <Button variant="outline" className="w-full">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Button>
              </Link>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-6 flex justify-between items-center">
          <Link to="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <Button variant="outline" size="sm" onClick={() => setIsLoggedIn(false)}>
            Logout
          </Button>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-accent flex items-center justify-center">
                <BarChart3 className="h-7 w-7 text-accent-foreground" />
              </div>
              <div>
                <CardTitle className="text-2xl">Electoral Officer Dashboard</CardTitle>
                <CardDescription>Real-time voting statistics and management</CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Registered Voters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-primary" />
                <p className="text-3xl font-bold">{stats.totalVoters}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Votes Cast</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 text-success" />
                <p className="text-3xl font-bold text-success">{stats.votesCast}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Remaining Voters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Clock className="h-8 w-8 text-warning" />
                <p className="text-3xl font-bold text-warning">{stats.remainingVoters}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Turnout %</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <BarChart3 className="h-8 w-8 text-accent" />
                <p className="text-3xl font-bold text-accent">{stats.turnoutPercentage.toFixed(1)}%</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Voting Progress</CardTitle>
            <CardDescription>Live polling percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={stats.turnoutPercentage} className="h-4 mb-2" />
            <p className="text-sm text-muted-foreground text-center">
              {stats.votesCast} of {stats.totalVoters} voters have cast their ballots
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Results Management</CardTitle>
            <CardDescription>Generate secret code to access voting results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-3">
                  The secret code provides one-time access to decrypt and view the voting results. 
                  This ensures that results can only be viewed when authorized by the electoral officer.
                </p>
              </div>
              <Button onClick={handleGenerateSecretCode} className="w-full">
                <Key className="mr-2 h-4 w-4" />
                Generate Secret Code for Results
              </Button>
              <Link to="/results">
                <Button variant="outline" className="w-full">
                  Go to Results Page
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPage;
