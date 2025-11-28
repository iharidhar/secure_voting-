import React, { useState } from 'react';
import VoterIdScanner from '../components/VoterIdScanner';
import { Button } from '@/components/ui/button';

const ScanVoterIdPage: React.FC = () => {
    const [scannedVoterId, setScannedVoterId] = useState<string | null>("VOTER0001");
    const [error, setError] = useState<string | null>(null);
    const [showScanner, setShowScanner] = useState(false);

    const handleScan = (voterId: string) => {
        setScannedVoterId(voterId);
        setError(null);
        setShowScanner(false);
    };

    const handleError = (errorMessage: string) => {
        setError(errorMessage);
        setScannedVoterId(null);
        setShowScanner(false);
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Scan Voter ID</h1>

            {!showScanner && (
                <Button onClick={() => setShowScanner(true)}>Start Scanner</Button>
            )}

            {showScanner && (
                <VoterIdScanner onScan={handleScan} onError={handleError} />
            )}

            {scannedVoterId && (
                <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
                    <p className="font-bold">Voter ID Scanned:</p>
                    <p>{scannedVoterId}</p>
                </div>
            )}

            {error && (
                <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                    <p className="font-bold">Error:</p>
                    <p>{error}</p>
                </div>
            )}
        </div>
    );
};

export default ScanVoterIdPage;
