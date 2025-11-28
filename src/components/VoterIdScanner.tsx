import React, { useEffect, useRef, useState, useCallback } from 'react';
import { BrowserMultiFormatReader } from '@zxing/browser';
import { NotFoundException } from '@zxing/library';

interface VoterIdScannerProps {
    onScan: (voterId: string) => void;
    onError: (error: string) => void;
}

const VoterIdScanner: React.FC<VoterIdScannerProps> = ({ onScan, onError }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isScanning, setIsScanning] = useState(true);
    const controlsRef = useRef<any>(null);

    const stopScanning = useCallback(() => {
        if (controlsRef.current) {
            try {
                controlsRef.current.stop();
                controlsRef.current = null;
            } catch (error) {
                console.error('Error stopping scanner:', error);
            }
        }
        
        // Stop all video tracks
        if (videoRef.current?.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            const tracks = stream.getTracks();
            tracks.forEach(track => {
                track.stop();
                stream.removeTrack(track);
            });
            videoRef.current.srcObject = null;
        }
    }, []);

    useEffect(() => {
        const codeReader = new BrowserMultiFormatReader();
        let isMounted = true;

        const startScanning = async () => {
            try {
                const videoInputDevices = await BrowserMultiFormatReader.listVideoInputDevices();
                if (videoInputDevices.length === 0) {
                    onError('No camera devices found.');
                    return;
                }

                const selectedDeviceId = videoInputDevices[0].deviceId;

                if (!isMounted) return;

                const controls = await codeReader.decodeFromVideoDevice(
                    selectedDeviceId,
                    videoRef.current!,
                    (result, err) => {
                        if (result) {
                            onScan(result.getText());
                            setIsScanning(false);
                            stopScanning();
                        } else if (err && !(err instanceof NotFoundException)) {
                            onError('Error scanning code.');
                            console.error(err);
                        }
                    }
                );

                if (isMounted) {
                    controlsRef.current = controls;
                } else {
                    // Clean up if component unmounted while initializing
                    controls.stop();
                }
            } catch (error) {
                if (isMounted) {
                    onError('Failed to start scanner.');
                    console.error('Scanner error:', error);
                }
            }
        };

        if (isScanning) {
            startScanning();
        }

        return () => {
            isMounted = false;
            stopScanning();
            // No need to call reset() as we're already cleaning up properly in stopScanning()
        };
    }, [isScanning, onScan, onError, stopScanning]);

    return (
        <div className="w-full max-w-md mx-auto">
            <video ref={videoRef} className="w-full rounded-lg shadow-lg" />
            {isScanning ? (
                <p className="text-center mt-2">Scanning for Voter ID...</p>
            ) : (
                <p className="text-center mt-2 text-green-500">Scan successful!</p>
            )}
        </div>
    );
};

export default VoterIdScanner;
