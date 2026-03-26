// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// OpenZeppelin v5
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/AccessControl.sol";

contract CertificateNFT is ERC721URIStorage, AccessControl {
    // =========================
    // STATE VARIABLES
    // =========================

    uint256 private _tokenIds;

    bytes32 public constant ISSUER_ROLE = keccak256("ISSUER_ROLE");

    // tokenId => revoked status
    mapping(uint256 => bool) public revoked;

    // =========================
    // EVENTS
    // =========================

    event CertificateMinted(
        address indexed student,
        uint256 indexed tokenId,
        string tokenURI
    );

    event CertificateRevoked(uint256 indexed tokenId);

    // =========================
    // CONSTRUCTOR
    // =========================

    constructor() ERC721("CertificateNFT", "CERT") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }

    // =========================
    // ADMIN FUNCTIONS
    // =========================

    function addIssuer(address issuer) external onlyRole(DEFAULT_ADMIN_ROLE) {
        grantRole(ISSUER_ROLE, issuer);
    }

    function removeIssuer(
        address issuer
    ) external onlyRole(DEFAULT_ADMIN_ROLE) {
        revokeRole(ISSUER_ROLE, issuer);
    }

    // =========================
    // CORE LOGIC
    // =========================

    function mintCertificate(
        address student,
        string memory tokenURI
    ) external onlyRole(ISSUER_ROLE) {
        require(student != address(0), "Invalid student");

        uint256 tokenId = _tokenIds;

        _safeMint(student, tokenId);
        _setTokenURI(tokenId, tokenURI);

        emit CertificateMinted(student, tokenId, tokenURI);

        _tokenIds++;
    }

    function revokeCertificate(uint256 tokenId) external onlyRole(ISSUER_ROLE) {
        require(_ownerOf(tokenId) != address(0), "Does not exist");
        require(!revoked[tokenId], "Already revoked");

        revoked[tokenId] = true;

        emit CertificateRevoked(tokenId);
    }

    function isValid(uint256 tokenId) external view returns (bool) {
        require(_ownerOf(tokenId) != address(0), "Does not exist");
        return !revoked[tokenId];
    }

    // =========================
    // SOULBOUND (NON-TRANSFERABLE)
    // =========================

    function _update(
        address to,
        uint256 tokenId,
        address auth
    ) internal override returns (address) {
        address from = _ownerOf(tokenId);

        // allow minting only
        require(from == address(0), "Non-transferable");

        return super._update(to, tokenId, auth);
    }

    // =========================
    // VIEW HELPERS (OPTIONAL)
    // =========================

    function totalCertificates() external view returns (uint256) {
        return _tokenIds;
    }

    // =========================
    // INTERFACE SUPPORT
    // =========================

    function supportsInterface(
        bytes4 interfaceId
    ) public view override(ERC721URIStorage, AccessControl) returns (bool) {
        return super.supportsInterface(interfaceId);
    }
}

// 0xfCb442Cf3CF75744E8ee6778BDB06bF96C3d0536
