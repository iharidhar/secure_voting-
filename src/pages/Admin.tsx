import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { BarChart3, Users, CheckCircle2, Clock, Key, ArrowLeft } from "lucide-react";
import { verifyAdmin, getVotingStats, saveSecretCode } from "@/lib/storage";
import { useWarningDialog } from "@/contexts/WarningDialogContext";
import WarningDialog from "@/components/WarningDialog";

const AdminPage = () => {
  const navigate = useNavigate();
  const { warning, showWarning, hideWarning } = useWarningDialog();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [stats, setStats] = useState({
    totalVoters: 0,
    votesCast: 0,
    remainingVoters: 0,
    turnoutPercentage: 0,
  });

  // Show warning dialog when not logged in and login form is not shown
  useEffect(() => {
    if (!isLoggedIn && !showLoginForm) {
      showWarning(
        "Admin Access Required", 
        "Please log in with your admin credentials to access the admin dashboard."
      );
    }
  }, [isLoggedIn, showLoginForm, showWarning]);

  const handleContinueToLogin = () => {
    hideWarning();
    setShowLoginForm(true);
    navigate('/admin');
  };

  // Update stats when logged in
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
      hideWarning();
      toast.success("Login Successful", {
        description: "Welcome to the Admin Dashboard"
      });
    } else {
      setPassword('');
      toast.error("Login Failed", {
        description: "Invalid username or password"
      });
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowLoginForm(false);
    setUsername('');
    setPassword('');
  };

  const handleGenerateSecretCode = () => {
    const code = Math.random().toString(36).substring(2, 15) + 
                Math.random().toString(36).substring(2, 15);
    saveSecretCode(code);
    
    toast.success("Secret Code Generated", {
      description: `Code: ${code}`,
      duration: 10000,
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="container mx-auto max-w-md">
          <WarningDialog
            isOpen={warning.isOpen}
            onClose={() => {
              hideWarning();
              navigate('/');
            }}
            onContinue={handleContinueToLogin}
            title={warning.title}
            description={warning.description}
          />
          
          {showLoginForm && (
            <div className="flex items-center justify-center min-h-[80vh]">
              <Card className="w-full">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-bold">Admin Login</CardTitle>
                  <CardDescription>
                    Enter your admin credentials to continue
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter username"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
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
                      Login
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigate('/')}
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back to Home
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <Button
            variant="outline"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Voters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Users className="h-6 w-6 text-muted-foreground" />
                <span className="text-2xl font-bold">{stats.totalVoters}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Votes Cast</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                <span className="text-2xl font-bold">{stats.votesCast}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Remaining</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Clock className="h-6 w-6 text-amber-500" />
                <span className="text-2xl font-bold">{stats.remainingVoters}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Turnout</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <BarChart3 className="h-6 w-6 text-blue-500" />
                <span className="text-2xl font-bold">{stats.turnoutPercentage.toFixed(1)}%</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Voting Progress</CardTitle>
              <CardDescription>Current voting statistics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Voting Progress</span>
                    <span>{stats.votesCast} of {stats.totalVoters} votes</span>
                  </div>
                  <Progress value={stats.turnoutPercentage} />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Results Management</CardTitle>
              <CardDescription>Manage voting results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Generate a one-time secret code to access the voting results.
                    This ensures only authorized personnel can view the results.
                  </p>
                </div>
                <Button
                  onClick={handleGenerateSecretCode}
                  className="w-full"
                >
                  <Key className="mr-2 h-4 w-4" />
                  Generate Secret Code
                </Button>
                <Link to="/results" className="block">
                  <Button variant="outline" className="w-full">
                    <BarChart3 className="mr-2 h-4 w-4" />
                    View Results
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;