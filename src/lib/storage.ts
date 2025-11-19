import { Block, Blockchain } from './blockchain';

export interface Voter {
  voterId: string;
  name: string;
  biometricHash: string;
}

export interface VotedRecord {
  voterId: string;
  timestamp: number;
  uniqueId: string;
}

export interface AdminCredentials {
  username: string;
  password: string;
}

const STORAGE_KEYS = {
  BLOCKCHAIN: 'voting_blockchain',
  VOTERS: 'registered_voters',
  VOTED_LIST: 'voted_voters',
  SECRET_CODE: 'secret_code',
  ADMIN: 'admin_credentials',
};

export const initializeDemoData = () => {
  // Check if already initialized
  if (localStorage.getItem('demo_initialized')) {
    return;
  }

  // Initialize voters (20 sample voters)
  const voters: Voter[] = [];
  for (let i = 1; i <= 20; i++) {
    const voterId = `VOTER${String(i).padStart(4, '0')}`;
    const biometric = i % 2 === 1 ? 'fingerprint123' : 'fingerprint456';
    voters.push({
      voterId,
      name: `Voter ${i}`,
      biometricHash: hashBiometric(biometric),
    });
  }
  localStorage.setItem(STORAGE_KEYS.VOTERS, JSON.stringify(voters));

  // Initialize blockchain
  const blockchain = new Blockchain();
  saveBlockchain(blockchain);

  // Initialize voted list
  localStorage.setItem(STORAGE_KEYS.VOTED_LIST, JSON.stringify([]));

  // Initialize admin credentials
  const admin: AdminCredentials = {
    username: 'electoral_officer',
    password: 'admin123',
  };
  localStorage.setItem(STORAGE_KEYS.ADMIN, JSON.stringify(admin));

  localStorage.setItem('demo_initialized', 'true');
};

export const hashBiometric = (biometric: string): string => {
  // Simple double hash for demo
  let hash = biometric;
  for (let i = 0; i < 2; i++) {
    let newHash = 0;
    for (let j = 0; j < hash.length; j++) {
      newHash = ((newHash << 5) - newHash) + hash.charCodeAt(j);
      newHash = newHash & newHash;
    }
    hash = Math.abs(newHash).toString(16);
  }
  return hash;
};

export const saveBlockchain = (blockchain: Blockchain) => {
  localStorage.setItem(STORAGE_KEYS.BLOCKCHAIN, JSON.stringify(blockchain.getChain()));
};

export const loadBlockchain = (): Blockchain => {
  const stored = localStorage.getItem(STORAGE_KEYS.BLOCKCHAIN);
  const blockchain = new Blockchain();
  if (stored) {
    const chain = JSON.parse(stored) as Block[];
    blockchain.chain = chain;
  }
  return blockchain;
};

export const getVoters = (): Voter[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.VOTERS);
  return stored ? JSON.parse(stored) : [];
};

export const getVoter = (voterId: string): Voter | null => {
  const voters = getVoters();
  return voters.find(v => v.voterId === voterId) || null;
};

export const getVotedList = (): VotedRecord[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.VOTED_LIST);
  return stored ? JSON.parse(stored) : [];
};

export const addToVotedList = (record: VotedRecord) => {
  const votedList = getVotedList();
  votedList.push(record);
  localStorage.setItem(STORAGE_KEYS.VOTED_LIST, JSON.stringify(votedList));
};

export const hasVoted = (voterId: string): VotedRecord | null => {
  const votedList = getVotedList();
  return votedList.find(v => v.voterId === voterId) || null;
};

export const saveSecretCode = (code: string) => {
  localStorage.setItem(STORAGE_KEYS.SECRET_CODE, code);
};

export const getSecretCode = (): string | null => {
  return localStorage.getItem(STORAGE_KEYS.SECRET_CODE);
};

export const verifyAdmin = (username: string, password: string): boolean => {
  const stored = localStorage.getItem(STORAGE_KEYS.ADMIN);
  if (!stored) return false;
  const admin: AdminCredentials = JSON.parse(stored);
  return admin.username === username && admin.password === password;
};

export const getVotingStats = () => {
  const voters = getVoters();
  const votedList = getVotedList();
  const totalVoters = voters.length;
  const votesCast = votedList.length;
  const remainingVoters = totalVoters - votesCast;
  const turnoutPercentage = totalVoters > 0 ? (votesCast / totalVoters) * 100 : 0;

  return {
    totalVoters,
    votesCast,
    remainingVoters,
    turnoutPercentage,
  };
};
