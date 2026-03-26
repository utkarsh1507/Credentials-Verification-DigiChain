import { Alchemy, Network } from "alchemy-sdk";

const config = {
  apiKey: import.meta.env.VITE_ALCHEMY_API_KEY,
  network: Network.ETH_SEPOLIA,
};

const alchemy = new Alchemy(config);

export const getNFTs = async (ownerAddress) => {
  const nfts = await alchemy.nft.getNftsForOwner(ownerAddress);

  return nfts.ownedNfts;
};