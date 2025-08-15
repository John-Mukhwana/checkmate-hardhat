
import { ethers as hardhatEthers } from "hardhat";
import { expect } from "chai";
import { formatBytes32String } from "@ethersproject/strings";

describe("JournalHash", function () {
  let journalHash: any;
  let owner: any;
  let addr1: any;

  beforeEach(async function () {
  [owner, addr1] = await hardhatEthers.getSigners();
  const JournalHash = await hardhatEthers.getContractFactory("JournalHash");
    journalHash = await JournalHash.deploy();
    await journalHash.deployed();
  });

  it("should add a journal hash for the sender", async function () {
  const hash = formatBytes32String("test-hash");
    await expect(journalHash.addJournalHash(hash))
      .to.emit(journalHash, "JournalHashAdded")
      .withArgs(owner.address, hash);
    const hashes = await journalHash.getJournalHashes(owner.address);
    expect(hashes[0]).to.equal(hash);
  });

  it("should return all journal hashes for a user", async function () {
  const hash1 = formatBytes32String("hash1");
  const hash2 = formatBytes32String("hash2");
    await journalHash.addJournalHash(hash1);
    await journalHash.addJournalHash(hash2);
    const hashes = await journalHash.getJournalHashes(owner.address);
    expect(hashes).to.deep.equal([hash1, hash2]);
  });

  it("should return the correct count of journal hashes", async function () {
  const hash1 = formatBytes32String("hash1");
    await journalHash.addJournalHash(hash1);
    const count = await journalHash.getJournalHashCount(owner.address);
    expect(count).to.equal(1);
  });

  it("should allow different users to store their own hashes", async function () {
  const hash1 = formatBytes32String("owner-hash");
  const hash2 = formatBytes32String("addr1-hash");
    await journalHash.addJournalHash(hash1);
    await journalHash.connect(addr1).addJournalHash(hash2);
    const ownerHashes = await journalHash.getJournalHashes(owner.address);
    const addr1Hashes = await journalHash.getJournalHashes(addr1.address);
    expect(ownerHashes[0]).to.equal(hash1);
    expect(addr1Hashes[0]).to.equal(hash2);
  });
});
