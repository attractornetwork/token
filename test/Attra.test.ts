import { HardhatEthersSigner } from "@nomicfoundation/hardhat-ethers/signers";
import { expect } from "chai";
import { ethers } from "hardhat";
import { Attractor } from "../typechain-types";

describe("Attractor", function () {
  let token: Attractor;
  let owner: HardhatEthersSigner;
  let recipient: HardhatEthersSigner;
  let other: HardhatEthersSigner;

  const INITIAL_SUPPLY = ethers.parseUnits("500000000", 18);

  beforeEach(async function () {
    [owner, recipient, other] = await ethers.getSigners();

    const AttractorFactory = await ethers.getContractFactory("Attractor");
    token = await AttractorFactory.deploy(recipient.address);
  });

  describe("Deployment", function () {
    it("should have correct name", async function () {
      expect(await token.name()).to.equal("Attractor");
    });

    it("should have correct symbol", async function () {
      expect(await token.symbol()).to.equal("ATTRA");
    });

    it("should have 18 decimals", async function () {
      expect(await token.decimals()).to.equal(18);
    });

    it("should mint initial supply to recipient", async function () {
      expect(await token.balanceOf(recipient.address)).to.equal(INITIAL_SUPPLY);
    });

    it("should have correct total supply", async function () {
      expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY);
    });
  });

  describe("ERC20 Transfers", function () {
    it("should transfer tokens between accounts", async function () {
      const amount = ethers.parseUnits("1000", 18);

      await token.connect(recipient).transfer(other.address, amount);

      expect(await token.balanceOf(other.address)).to.equal(amount);
      expect(await token.balanceOf(recipient.address)).to.equal(
        INITIAL_SUPPLY - amount
      );
    });

    it("should revert transfer with insufficient balance", async function () {
      const amount = ethers.parseUnits("1", 18);

      await expect(
        token.connect(other).transfer(recipient.address, amount)
      ).to.be.revertedWithCustomError(token, "ERC20InsufficientBalance");
    });

    it("should approve and transferFrom", async function () {
      const amount = ethers.parseUnits("1000", 18);

      await token.connect(recipient).approve(owner.address, amount);
      expect(await token.allowance(recipient.address, owner.address)).to.equal(
        amount
      );

      await token
        .connect(owner)
        .transferFrom(recipient.address, other.address, amount);

      expect(await token.balanceOf(other.address)).to.equal(amount);
    });

    it("should revert transferFrom with insufficient allowance", async function () {
      const amount = ethers.parseUnits("1000", 18);

      await expect(
        token
          .connect(owner)
          .transferFrom(recipient.address, other.address, amount)
      ).to.be.revertedWithCustomError(token, "ERC20InsufficientAllowance");
    });
  });

  describe("ERC20Burnable", function () {
    it("should burn tokens", async function () {
      const burnAmount = ethers.parseUnits("1000", 18);

      await token.connect(recipient).burn(burnAmount);

      expect(await token.balanceOf(recipient.address)).to.equal(
        INITIAL_SUPPLY - burnAmount
      );
      expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY - burnAmount);
    });

    it("should revert burn with insufficient balance", async function () {
      const burnAmount = ethers.parseUnits("1", 18);

      await expect(
        token.connect(other).burn(burnAmount)
      ).to.be.revertedWithCustomError(token, "ERC20InsufficientBalance");
    });

    it("should burnFrom with allowance", async function () {
      const burnAmount = ethers.parseUnits("1000", 18);

      await token.connect(recipient).approve(owner.address, burnAmount);
      await token.connect(owner).burnFrom(recipient.address, burnAmount);

      expect(await token.balanceOf(recipient.address)).to.equal(
        INITIAL_SUPPLY - burnAmount
      );
      expect(await token.totalSupply()).to.equal(INITIAL_SUPPLY - burnAmount);
    });

    it("should revert burnFrom without allowance", async function () {
      const burnAmount = ethers.parseUnits("1000", 18);

      await expect(
        token.connect(owner).burnFrom(recipient.address, burnAmount)
      ).to.be.revertedWithCustomError(token, "ERC20InsufficientAllowance");
    });
  });
});
