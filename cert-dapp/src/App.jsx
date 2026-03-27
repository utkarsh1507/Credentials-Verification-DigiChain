import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useWriteContract, useReadContract } from "wagmi";
import { CONTRACT_ADDRESS, ABI } from "./contract";
import { useState, useEffect } from "react";
import { getNFTs } from "./fetchNFTs";
import { BitcoinNode } from "./animations/BitcoinNode";
import { EthereumCrystal } from "./animations/EthereumCrystal";
import { BlockchainMesh } from "./animations/BlockchainMesh";
import { SmartContract } from "./animations/SmartContract";
import { SecureShield } from "./animations/SecureShield";
import "./App.css";

function App() {
  const { address } = useAccount();
  const { writeContract } = useWriteContract();

  const [file, setFile] = useState(null);
  const [nfts, setNfts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  const [studentAddress, setStudentAddress] = useState("");
  const [certTitle, setCertTitle] = useState("");
  const [issueDate, setIssueDate] = useState("");

  // Theme support
  const [theme, setTheme] = useState("light");

  // Read Issuer Role Hash
  const { data: issuerRoleHash } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: "ISSUER_ROLE",
  });

  // Read if current connected wallet has ISSUER_ROLE
  const { data: isIssuer } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: ABI,
    functionName: "hasRole",
    args: address && issuerRoleHash ? [issuerRoleHash, address] : undefined,
    query: {
      enabled: !!address && !!issuerRoleHash
    }
  });

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const defaultTheme = prefersDark ? "dark" : "light";
    setTheme(defaultTheme);
    document.documentElement.setAttribute('data-theme', defaultTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleMint = async () => {
    if (!file) return alert("Please upload a certificate first");
    if (!studentAddress) return alert("Please enter the student's wallet address");
    if (!certTitle) return alert("Please enter a certificate title");
    if (!issueDate) return alert("Please enter the issue date");

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

      const uploadRes = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData,
      });

      const { ipfsHash } = await uploadRes.json();

      const metadata = {
        name: certTitle,
        description: "Official Digital Certificate",
        image: `ipfs://${ipfsHash}`,
        attributes: [
          { trait_type: "Issue Date", value: issueDate },
          { trait_type: "Issuer", value: address }
        ]
      };

      const metaRes = await fetch(`${API_URL}/upload-json`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(metadata),
      });

      const metaData = await metaRes.json();
      const tokenURI = `ipfs://${metaData.ipfsHash}`;

      writeContract({
        address: CONTRACT_ADDRESS,
        abi: ABI,
        functionName: "mintCertificate",
        args: [studentAddress, tokenURI],
      });
    } catch (error) {
      console.error(error);
      alert("Error minting certificate");
    } finally {
      setLoading(false);
    }
  };

  const loadNFTs = async () => {
    try {
      setFetching(true);
      const data = await getNFTs(address);

      if (data && Array.isArray(data)) {
        const myCerts = data.filter(nft =>
          nft.contract?.address?.toLowerCase() === CONTRACT_ADDRESS.toLowerCase()
        );
        setNfts(myCerts);
      } else {
        setNfts([]);
      }
    } catch (error) {
      console.error("Error loading NFTs:", error);
    } finally {
      setFetching(false);
    }
  };

  const getImageUrl = (nft) => {
    let url = nft.image?.cachedUrl || nft.image?.gateway || nft.image?.originalUrl || nft.media?.[0]?.gateway || nft.rawMetadata?.image;
    if (url && url.startsWith("ipfs://")) {
      return url.replace("ipfs://", "https://ipfs.io/ipfs/");
    }
    return url || "/digichain-logo.jpeg";
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo-container">
          <img src="/digichain-logo.jpeg" alt="Digichain" className="logo" />
        </div>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <ConnectButton
            accountStatus={{
              smallScreen: 'avatar',
              largeScreen: 'full',
            }}
            showBalance={false}
          />
        </div>
      </nav>

      <main className="main-content">
        {!address ? (
          <div className="hero-section">
            <div className="arcen-bg-glow"></div>
            <div className="badge">Pioneering Digital Trust</div>
            <h1 className="hero-title">
              Credentials mapped to the <br />
              <span className="scrolling-text-container">
                <span className="scrolling-text">
                  <span>Blockchain.</span>
                  <span>Web3.</span>
                  <span>Decentralized World.</span>
                  <span>Future.</span>
                  <span>Blockchain.</span>
                </span>
              </span>
            </h1>


            <div className="hero-animations">
              <BitcoinNode className="anim-bitcoin" />
              <EthereumCrystal className="anim-ethereum" />
              <BlockchainMesh className="anim-mesh" />
              <SmartContract className="anim-contract" />
              <SecureShield className="anim-shield" />
            </div>
          </div>
        ) : (
          <>
            {isIssuer && (
              <div className="clean-card fade-in">
                <h3>Issuer Dashboard</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '14px' }}>
                  You have authorized issuer access. Fill the details below to mint a new tamper-proof credential to a student.
                </p>
                <div className="mint-form">
                  <input
                    type="text"
                    className="app-input"
                    placeholder="Student Wallet Address (0x...)"
                    value={studentAddress}
                    onChange={(e) => setStudentAddress(e.target.value)}
                  />
                  <input
                    type="text"
                    className="app-input"
                    placeholder="Certificate Title (e.g., Hackathon Winner)"
                    value={certTitle}
                    onChange={(e) => setCertTitle(e.target.value)}
                  />
                  <div className="date-wrapper">
                    <span className="input-label">Date of Issue:</span>
                    <input
                      type="date"
                      className="app-input"
                      value={issueDate}
                      onChange={(e) => setIssueDate(e.target.value)}
                    />
                  </div>
                  <div className="file-input-wrapper">
                    <span className="input-label">Certificate Media (PDF/Image):</span>
                    <input
                      type="file"
                      style={{ marginTop: '8px' }}
                      onChange={(e) => setFile(e.target.files[0])}
                      accept="image/*,.pdf"
                    />
                  </div>
                  <button
                    className="action-btn primary-pulse"
                    onClick={handleMint}
                    disabled={loading}
                    style={{ marginTop: '10px' }}
                  >
                    {loading ? "Processing Metadata..." : "Sign & Mint Certificate"}
                  </button>
                </div>
              </div>
            )}

            <div className="clean-card fade-in delay-anim" style={{ maxWidth: '1000px', marginTop: isIssuer ? '20px' : '0' }}>
              <h3>{isIssuer ? 'Global Issued Certificates' : 'Your Verified Certificates'}</h3>
              <button
                className="action-btn secondary-btn"
                onClick={loadNFTs}
                style={{ width: '100%', marginBottom: '10px' }}
                disabled={fetching}
              >
                {fetching ? "Synchronizing Nodes..." : "View issued Certificates on Blockchain"}
              </button>

              {nfts.length === 0 && !fetching && (
                <p style={{ marginTop: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  No certificates from this contract were found.
                </p>
              )}

              {nfts.length > 0 && (
                <div className="gallery-grid">
                  {nfts.map((nft, index) => (
                    <div className="nft-card" key={index}>
                      <div className="nft-image-container">
                        <img
                          src={getImageUrl(nft)}
                          alt={nft.title || nft.name || "Certificate"}
                        />
                      </div>
                      <div className="nft-info">
                        <p className="nft-title">{nft.title || nft.name || `Certificate #${index + 1}`}</p>
                        <div className="nft-details">
                          <span className="nft-badge">Token ID: {nft.tokenId || "Unknown"}</span>
                        </div>
                        {nft.rawMetadata?.attributes?.find(a => a.trait_type === 'Issue Date') && (
                          <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '12px' }}>
                            Issued: {nft.rawMetadata.attributes.find(a => a.trait_type === 'Issue Date').value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;