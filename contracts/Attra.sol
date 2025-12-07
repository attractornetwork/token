// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {
    ERC20Burnable
} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";

contract Attractor is ERC20, ERC20Burnable {
    constructor(address recipient) ERC20("Attractor", "ATTRA") {
        _mint(recipient, 500000000 * 10 ** decimals());
    }
}
