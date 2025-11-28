import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, XCircle, ArrowLeft, Search, ArrowRight, UserCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { loadBlockchain } from "@/lib/storage";
import VoterIdScanner from "@/components/VoterIdScanner";

const VerifyPage = () => {
  const [uniqueId, setUniqueId] = useState('');
  const [cameraAvailable, setCameraAvailable] = useState<boolean | null>(null);
  const [showManualInput, setShowManualInput] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    found: boolean;
    timestamp?: number;
  } | null>(null);

  useEffect(() => {
    // Check camera availability when component mounts
    const checkCamera = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(device => device.kind === 'videoinput');
        setCameraAvailable(videoDevices.length > 0);
      } catch (error) {
        console.error('Error checking camera availability:', error);
        setCameraAvailable(false);
      }
    };
    checkCamera();
  }, []);

  const handleScanSuccess = (scannedId: string) => {
    setUniqueId(scannedId);
    // Auto-verify after scan
    verifyVote(scannedId);
  };

  const handleScanError = (error: string) => {
    console.error('Scan error:', error);
    setShowManualInput(true);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    verifyVote(uniqueId);
  };

  const verifyVote = (id: string) => {
    const blockchain = loadBlockchain();
    const chain = blockchain.getChain();
    
    const voteBlock = chain.find(block => block.data.uniqueId === id.trim());
    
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

  // Reset function if needed in the future
  // const handleReset = () => {
  //   setUniqueId('');
  //   setVerificationResult(null);
  //   setShowManualInput(false);
  // };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-3xl">
        <div className="mb-8">
          <Link to="/">
            <Button variant="outline" size="sm" className="text-base">
              <ArrowLeft className="mr-2 h-5 w-5" />
              Back to Home
            </Button>
          </Link>
        </div>

        <Card className="bg-gradient-to-br from-background to-muted/10 border-primary/30 shadow-xl">
          <CardHeader className="border-b border-primary/20">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold text-foreground">Verify Your Vote</CardTitle>
                <CardDescription className="text-base">Check if your vote was recorded correctly</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="py-8 px-6">
            {verificationResult ? (
              <div className={`mt-6 p-6 rounded-xl border-2 ${verificationResult.found ? 'border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800' : 'border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800'}`}>
                {verificationResult.found ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-green-100 dark:bg-green-800/50">
                        <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-green-800 dark:text-green-200">Vote Verified Successfully!</h3>
                    </div>
                    <div className="pl-11">
                      <p className="text-green-700 dark:text-green-300">
                        Your vote was recorded on <span className="font-medium">{new Date(verificationResult.timestamp!).toLocaleString()}</span>
                      </p>
                      <div className="mt-4 p-3 bg-white dark:bg-background/50 rounded-lg border border-green-200 dark:border-green-800">
                        <p className="text-sm font-medium text-green-800 dark:text-green-200 mb-1">Vote ID:</p>
                        <p className="font-mono text-xs bg-green-50 dark:bg-green-900/30 p-2 rounded break-all">{uniqueId}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-red-100 dark:bg-red-800/50">
                        <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-red-800 dark:text-red-200">Vote Not Found</h3>
                    </div>
                    <div className="pl-11">
                      <p className="text-red-700 dark:text-red-300">
                        We couldn't find a vote with the provided ID. Please check and try again.
                      </p>
                      <div className="mt-4 p-3 bg-white dark:bg-background/50 rounded-lg border border-red-200 dark:border-red-800">
                        <p className="text-sm font-medium text-red-800 dark:text-red-200 mb-1">Troubleshooting:</p>
                        <ul className="text-sm text-red-700 dark:text-red-300 list-disc pl-5 space-y-1">
                          <li>Double-check the ID for typos</li>
                          <li>Ensure you're using the correct ID format</li>
                          <li>If you just voted, wait a moment and try again</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {cameraAvailable === true && !showManualInput && (
                  <div className="py-8 px-6">
                    <div className="max-w-2xl mx-auto space-y-8">
                      <div className="rounded-lg border p-4">
                        <div className="aspect-video bg-muted rounded-md overflow-hidden">
                          <VoterIdScanner 
                            onScan={handleScanSuccess}
                            onError={handleScanError}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground text-center mt-2">
                          Position the QR code in front of the camera
                        </p>
                      </div>
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="w-full"
                        onClick={() => setShowManualInput(true)}
                      >
                        <UserCheck className="h-4 w-4 mr-2" />
                        Enter ID Manually
                      </Button>
                    </div>
                  </div>
                )}
                {(cameraAvailable === false || showManualInput) && (
                  <div className="py-8 px-6">
                    <div className="max-w-2xl mx-auto space-y-8">
                      <form onSubmit={handleVerify} className="space-y-6 bg-gray-50/80 dark:bg-background/70 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                        <div className="space-y-2">
                          <Label htmlFor="uniqueId" className="text-base font-medium text-gray-800 dark:text-foreground">Vote ID or Voter ID</Label>
                          <Input
                            id="uniqueId"
                            placeholder="Enter your unique vote ID or Voter ID"
                            value={uniqueId}
                            onChange={(e) => setUniqueId(e.target.value)}
                            required
                            className="h-12 text-base py-2 px-4"
                          />
                          <p className="text-sm text-muted-foreground mt-2">
                            Enter the ID you received after voting or your Voter ID
                          </p>
                        </div>
                        <Button 
                          type="submit" 
                          className="w-full h-12 text-base font-medium bg-primary hover:bg-primary/90 transition-colors"
                        >
                          <Search className="mr-2 h-5 w-5" />
                          Verify Vote
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </form>
                    </div>
                  </div>
                )}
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
