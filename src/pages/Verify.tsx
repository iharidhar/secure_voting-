import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, XCircle, Search, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { loadBlockchain } from "@/lib/storage";

const VerifyPage = () => {
  const [uniqueId, setUniqueId] = useState('');
  const [verificationResult, setVerificationResult] = useState<{
    found: boolean;
    timestamp?: number;
  } | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    
    const blockchain = loadBlockchain();
    const chain = blockchain.getChain();
    
    const voteBlock = chain.find(block => block.data.uniqueId === uniqueId.trim());
    
    if (voteBlock) {
      setVerificationResult({
        found: true,
        timestamp: voteBlock.timestamp,
      });
    } else {
      setVerificationResult({
        found: false,
      });
    }
  };

  const handleReset = () => {
    setUniqueId('');
    setVerificationResult(null);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-2xl">
        <div className="mb-6">
          <Link to="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-success flex items-center justify-center">
                <Search className="h-7 w-7 text-success-foreground" />
              </div>
              <div>
                <CardTitle className="text-2xl">Verify Your Vote</CardTitle>
                <CardDescription>Check if your vote was recorded on the blockchain</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {!verificationResult ? (
              <form onSubmit={handleVerify} className="space-y-4">
                <div>
                  <Label htmlFor="uniqueId">Unique Vote ID</Label>
                  <Input
                    id="uniqueId"
                    placeholder="Enter your unique vote ID"
                    value={uniqueId}
                    onChange={(e) => setUniqueId(e.target.value)}
                    required
                    className="font-mono"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Enter the unique ID you received after casting your vote
                  </p>
                </div>
                <Button type="submit" className="w-full">
                  <Search className="mr-2 h-4 w-4" />
                  Verify Vote
                </Button>
              </form>
            ) : (
              <div className="space-y-4">
                {verificationResult.found ? (
                  <div className="p-6 bg-success/10 border-2 border-success rounded-lg text-center">
                    <CheckCircle2 className="h-16 w-16 mx-auto mb-3 text-success" />
                    <h3 className="text-xl font-semibold text-success mb-2">Vote Verified</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Your vote was successfully recorded on the blockchain
                    </p>
                    <div className="p-4 bg-card rounded-lg">
                      <p className="text-sm font-medium mb-2">Vote Status: <span className="text-success">RECORDED</span></p>
                      {verificationResult.timestamp && (
                        <p className="text-sm text-muted-foreground">
                          Timestamp: {new Date(verificationResult.timestamp).toLocaleString()}
                        </p>
                      )}
                    </div>
                    <div className="mt-4 p-3 bg-muted rounded-lg">
                      <p className="text-xs text-muted-foreground">
                        ✓ Your vote is secure and anonymously stored<br/>
                        ✓ No personal information is linked to your vote<br/>
                        ✓ Your vote choice remains confidential
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-6 bg-destructive/10 border-2 border-destructive rounded-lg text-center">
                    <XCircle className="h-16 w-16 mx-auto mb-3 text-destructive" />
                    <h3 className="text-xl font-semibold text-destructive mb-2">Vote Not Found</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      No vote record found with this unique ID
                    </p>
                    <div className="p-4 bg-card rounded-lg">
                      <p className="text-sm font-medium mb-2">Vote Status: <span className="text-destructive">NOT FOUND</span></p>
                      <p className="text-xs text-muted-foreground">
                        Please verify your unique ID and try again
                      </p>
                    </div>
                  </div>
                )}

                <Button onClick={handleReset} className="w-full" variant="outline">
                  Verify Another Vote
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">Privacy Notice</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Your unique vote ID only confirms if your vote was recorded</li>
              <li>• Your vote choice is encrypted and cannot be revealed through verification</li>
              <li>• No personal information is linked to your vote on the blockchain</li>
              <li>• Complete anonymity is maintained throughout the process</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VerifyPage;
