
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

/**
 * @title JournalHash
 * @author cypherpulse.base.eth
 * @notice This contract allows users to securely store and manage hashes of their journal entries on the Ethereum blockchain.
 * @dev This contract allows users to securely store and manage hashes of their journal entries on the Ethereum blockchain.
 *      Each user can add new journal hashes, retrieve all their stored hashes, and check the total number of hashes they have submitted.
 *      All journal hashes are public and can be retrieved by anyone, but only the sender can add their own hashes.
 */
contract JournalHash {
    /**
     * @dev Mapping from user address to an array of journal entry hashes (bytes32).
     */
    mapping(address => bytes32[]) private userJournalHashes;

    /**
     * @dev Emitted when a new journal hash is added by a user.
     * @param user The address of the user who added the hash.
     * @param hash The journal entry hash added.
     */
    event JournalHashAdded(address indexed user, bytes32 hash);

    /**
     * @notice Add a new journal entry hash for the sender.
     * @param hash The hash of the journal entry to add (must be bytes32).
     * @dev Stores the hash in the sender's array and emits JournalHashAdded event.
     */
    function addJournalHash(bytes32 hash) external {
        userJournalHashes[msg.sender].push(hash);
        emit JournalHashAdded(msg.sender, hash);
    }

    /**
     * @notice Retrieve all journal entry hashes for a given user address.
     * @param user The address of the user whose journal hashes to retrieve.
     * @return Array of bytes32 journal hashes for the user.
     */
    function getJournalHashes(address user) external view returns (bytes32[] memory) {
        return userJournalHashes[user];
    }

    /**
     * @notice Get the total number of journal entry hashes for a given user address.
     * @param user The address of the user whose journal hash count to retrieve.
     * @return The count of journal hashes for the user.
     */
    function getJournalHashCount(address user) external view returns (uint256) {
        return userJournalHashes[user].length;
    }
}