import CryptoJS from 'crypto-js';

export interface Vote {
  uniqueId: string;
  encryptedVote: string;
  timestamp: number;
}

export interface Block {
  index: number;
  timestamp: number;
  data: Vote;
  previousHash: string;
  hash: string;
  nonce: number;
}

export class Blockchain {
  chain: Block[];
  difficulty: number;

  constructor() {
    this.chain = [this.createGenesisBlock()];
    this.difficulty = 2;
  }

  createGenesisBlock(): Block {
    return {
      index: 0,
      timestamp: Date.now(),
      data: {
        uniqueId: 'genesis',
        encryptedVote: 'genesis',
        timestamp: Date.now(),
      },
      previousHash: '0',
      hash: this.calculateHash(0, Date.now(), { uniqueId: 'genesis', encryptedVote: 'genesis', timestamp: Date.now() }, '0', 0),
      nonce: 0,
    };
  }

  calculateHash(index: number, timestamp: number, data: Vote, previousHash: string, nonce: number): string {
    return CryptoJS.SHA256(index + timestamp + JSON.stringify(data) + previousHash + nonce).toString();
  }

  getLatestBlock(): Block {
    return this.chain[this.chain.length - 1];
  }

  mineBlock(data: Vote): Block {
    const previousBlock = this.getLatestBlock();
    const newBlock: Block = {
      index: previousBlock.index + 1,
      timestamp: Date.now(),
      data,
      previousHash: previousBlock.hash,
      hash: '',
      nonce: 0,
    };

    while (!newBlock.hash.startsWith('0'.repeat(this.difficulty))) {
      newBlock.nonce++;
      newBlock.hash = this.calculateHash(
        newBlock.index,
        newBlock.timestamp,
        newBlock.data,
        newBlock.previousHash,
        newBlock.nonce
      );
    }

    return newBlock;
  }

  addBlock(data: Vote): Block {
    const newBlock = this.mineBlock(data);
    this.chain.push(newBlock);
    return newBlock;
  }

  isChainValid(): boolean {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      const recalculatedHash = this.calculateHash(
        currentBlock.index,
        currentBlock.timestamp,
        currentBlock.data,
        currentBlock.previousHash,
        currentBlock.nonce
      );

      if (currentBlock.hash !== recalculatedHash) {
        return false;
      }

      if (currentBlock.previousHash !== previousBlock.hash) {
        return false;
      }

      if (!currentBlock.hash.startsWith('0'.repeat(this.difficulty))) {
        return false;
      }
    }
    return true;
  }

  getChain(): Block[] {
    return this.chain;
  }
}

export const encryptVote = (vote: string, key: string): string => {
  return CryptoJS.AES.encrypt(vote, key).toString();
};

export const decryptVote = (encryptedVote: string, key: string): string => {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedVote, key);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch {
    return '';
  }
};

export const hashBiometric = (biometric: string): string => {
  const firstHash = CryptoJS.SHA256(biometric).toString();
  const secondHash = CryptoJS.SHA256(firstHash).toString();
  return secondHash;
};

export const generateUniqueId = (serialNumber: string, voterId: string): string => {
  return CryptoJS.SHA256(serialNumber + voterId).toString();
};
