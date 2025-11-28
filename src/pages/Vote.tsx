import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Vote as VoteIcon, Fingerprint, CheckCircle2, Printer, ArrowLeft, UserCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getVoter, hasVoted, addToVotedList, loadBlockchain, saveBlockchain, hashBiometric } from "@/lib/storage";
import { encryptVote, generateUniqueId } from "@/lib/blockchain";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import VoterIdScanner from "@/components/VoterIdScanner";

const candidates = [
  { id: "CAND001", name: "Candidate A", party: "Party Alpha" },
  { id: "CAND002", name: "Candidate B", party: "Party Beta" },
  { id: "CAND003", name: "Candidate C", party: "Party Gamma" },
  { id: "CAND004", name: "Candidate D", party: "Party Delta" },
];

const VotePage = () => {
  const [step, setStep] = useState<'id' | 'biometric' | 'ballot' | 'receipt'>('id');
  const [voterId, setVoterId] = useState('VOTER0001');
  const [biometric, setBiometric] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState('');
  const [uniqueId, setUniqueId] = useState('');
  const [serialNumber, setSerialNumber] = useState('');


  const handleIdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifyVoterId(voterId);
  };

  const verifyVoterId = (id: string) => {
    const voter = getVoter(id.trim().toUpperCase());
    if (!voter) {
      toast.error("Invalid Voter ID", {
        description: "This voter ID is not registered in the system."
      });
      return false;
    }

    const votedRecord = hasVoted(id.trim().toUpperCase());
    if (votedRecord) {
      toast.error("Already Voted", {
        description: `This voter already cast their vote on ${new Date(votedRecord.timestamp).toLocaleString()}`
      });
      return false;
    }

    toast.success("Voter ID Verified", {
      description: "Please proceed to biometric verification."
    });
    setStep('biometric');
    return true;
  };

  const handleBiometricSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const voter = getVoter(voterId.trim().toUpperCase());
    if (!voter) return;

    const biometricHash = hashBiometric(biometric);
    if (biometricHash !== voter.biometricHash) {
      toast.error("Biometric Verification Failed", {
        description: "Fingerprint does not match records. Please try again."
      });
      setBiometric('');
      return;
    }

    toast.success("Biometric Verified", {
      description: "You may now proceed to cast your vote."
    });
    const serial = `SN${Date.now().toString().slice(-8)}`;
    setSerialNumber(serial);
    setStep('ballot');
  };

  const handleVoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedCandidate) {
      toast.error("No Candidate Selected", {
        description: "Please select a candidate to vote for."
      });
      return;
    }

    // Generate unique ID
    const uid = generateUniqueId(serialNumber, voterId);
    setUniqueId(uid);

    // Encrypt vote
    const encryptedVote = encryptVote(selectedCandidate, 'voting_system_secret_key');

    // Add to blockchain
    const blockchain = loadBlockchain();
    blockchain.addBlock({
      uniqueId: uid,
      encryptedVote,
      timestamp: Date.now(),
    });
    saveBlockchain(blockchain);

    // Add to voted list
    addToVotedList({
      voterId: voterId.trim().toUpperCase(),
      timestamp: Date.now(),
      uniqueId: uid,
    });

    toast.success("Vote Cast Successfully", {
      description: "Your vote has been recorded on the blockchain."
    });
    setStep('receipt');
  };

  const handlePrint = () => {
    toast.success("Receipt Printing", {
      description: "Your ballot receipt is being printed..."
    });
  };

  const handleNewVote = () => {
    setStep('id');
    setVoterId('VOTER0001');
    setBiometric('');
    setSelectedCandidate('');
    setUniqueId('');
    setSerialNumber('');
  };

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
                <VoteIcon className="h-8 w-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold text-foreground">Cast Your Vote</CardTitle>
                <CardDescription className="text-base">Secure voting with biometric verification</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {step === 'id' && (
              <div className="max-w-2xl mx-auto space-y-8">
                <form onSubmit={handleIdSubmit} className="space-y-6 bg-white/50 dark:bg-background/50 p-6 rounded-xl border border-border/50">
                  <div className="space-y-2">
                    <Label htmlFor="voterId" className="text-base font-medium">Voter ID</Label>
                    <Input
                      id="voterId"
                      placeholder="Enter your Voter ID (e.g., VOTER0001)"
                      value={voterId}
                      onChange={(e) => setVoterId(e.target.value)}
                      required
                      autoFocus
                      className="h-12 text-base py-2 px-4"
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      Demo: Use VOTER0001 to VOTER0020
                    </p>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full h-12 text-base font-medium bg-primary hover:bg-primary/90 transition-colors"
                  >
                    Verify Voter ID
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </div>
            )}

            {step === 'biometric' && (
              <form onSubmit={handleBiometricSubmit} className="space-y-4">
                <div className="p-4 bg-muted rounded-lg text-center">
                  <Fingerprint className="h-16 w-16 mx-auto mb-2 text-primary" />
                  <p className="text-sm text-muted-foreground">
                    Place your finger on the scanner
                  </p>
                </div>
                <div>
                  <Label htmlFor="biometric">Biometric Input</Label>
                  <Input
                    id="biometric"
                    type="password"
                    placeholder="Enter biometric (Demo: fingerprint123 or fingerprint456)"
                    value={biometric}
                    onChange={(e) => setBiometric(e.target.value)}
                    required
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Odd voters: fingerprint123 | Even voters: fingerprint456
                  </p>
                </div>
                <Button type="submit" className="w-full">
                  Verify Biometric
                </Button>
              </form>
            )}

            {step === 'ballot' && (
              <form onSubmit={handleVoteSubmit} className="space-y-4">
                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-sm font-medium">
                    Serial Number: <span className="font-mono text-primary">{serialNumber}</span>
                  </p>
                </div>
                
                <div>
                  <Label>Select Your Candidate</Label>
                  <RadioGroup value={selectedCandidate} onValueChange={setSelectedCandidate}>
                    <div className="space-y-3 mt-3">
                      {candidates.map((candidate) => (
                        <div key={candidate.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50">
                          <RadioGroupItem value={candidate.id} id={candidate.id} />
                          <Label htmlFor={candidate.id} className="flex-1 cursor-pointer">
                            <div className="font-medium">{candidate.name}</div>
                            <div className="text-sm text-muted-foreground">{candidate.party}</div>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>

                <Button type="submit" className="w-full">
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Confirm Vote
                </Button>
              </form>
            )}

            {step === 'receipt' && (
              <div className="space-y-4">
                <div className="p-6 bg-success/10 border-2 border-success rounded-lg text-center">
                  <CheckCircle2 className="h-16 w-16 mx-auto mb-3 text-success" />
                  <h3 className="text-xl font-semibold text-success mb-2">Vote Recorded Successfully</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Your vote has been securely recorded on the blockchain
                  </p>
                  <div className="p-4 bg-card rounded-lg">
                    <p className="text-sm font-medium mb-2">Your Unique Vote ID:</p>
                    <p className="font-mono text-xs bg-muted p-2 rounded break-all">{uniqueId}</p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">
                    Save this ID to verify your vote later
                  </p>
                </div>

                <Button onClick={handlePrint} className="w-full" variant="outline">
                  <Printer className="mr-2 h-4 w-4" />
                  Print Receipt
                </Button>

                <Button onClick={handleNewVote} className="w-full">
                  Process Next Voter
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VotePage;
