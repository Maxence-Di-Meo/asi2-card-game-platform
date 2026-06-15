export default class Game {
  constructor(id, playerID) {
    this.id = id;
    this.state = {
      players: [null, null],
      currentTurn: playerID,
      log: [],
    };
  }

  addPlayer(player) {
    const emptySlotIndex = this.state.players.findIndex((p) => p === null);
    if (emptySlotIndex !== -1) {
      this.state.players[emptySlotIndex] = player;
      return true;
    }
    return false;
  }

  nextTurn() {
    const currentPlayer = this.state.players.find(
      (p) => p.id === this.state.currentTurn
    );
    if (currentPlayer) {
      currentPlayer.actionPoints += 2;
    }
    const tmp = this.state.players.find((p) => p.id !== this.state.currentTurn);
    this.state.currentTurn = tmp.id;
  }

  selectCard(player, card) {
    player.cardList.push(card);
  }

  attack(attackerId, attackingCardId, targetCardId) {
    const attackerIndex = this.state.players.findIndex(
      (p) => p?.id === attackerId
    );
    const defenderIndex = (attackerIndex + 1) % 2;

    if (attackerIndex === -1 || defenderIndex === -1) return null;

    const attacker = this.state.players[attackerIndex];
    const defender = this.state.players[defenderIndex];

    if (attacker.actionPoints < 1) return "Not enough action points.";

    const attackingCard = attacker.cardList.find(
      (c) => c.id === attackingCardId
    );
    const defendingCard = defender.cardList.find((c) => c.id === targetCardId);

    if (!attackingCard || !defendingCard) return "Invalid attack.";
    if (attackingCard.energy < 1)
      return "Not enough energy on the attacking card.";

    // Calcul des dégâts
    const randomFactor = Math.random() * 0.5 + 0.75;
    const isCriticalHit = Math.random() < 0.1; // 10% chance for a critical hit
    const isDodge = Math.random() < 0.2; // 20% chance to dodge

    if (isDodge) {
      this.state.log.push(`${defender.login} dodged the attack!`);
      return `${defender.login} dodged the attack!`;
    }

    let damage = Math.max(
      Math.floor((attackingCard.attack - defendingCard.defence) * randomFactor),
      0
    );

    if (isCriticalHit) {
      damage *= 2;
      this.state.log.push(`Critical hit!`);
    }

    defendingCard.hp -= damage;
    attacker.actionPoints -= 2;
    attackingCard.energy -= 1;

    // Ajout au log
    const logEntry = `${attacker.login} attacked ${defender.login} for ${damage} damage.`;
    this.state.log.push(logEntry);

    if (defendingCard.hp <= 0) {
      defender.cardList = defender.cardList.filter(
        (c) => c.id !== targetCardId
      );
      this.state.log.push(`${defender.login} lost a card!`);
    }

    return logEntry;
  }

  addActionPoint(playerId, pointAmount) {
    const player = this.state.players.find((p) => p?.id === playerId);
    if (player) {
      player.actionPoints += pointAmount;
      this.state.log.push(`${player.login} gained an action point.`);
    }
  }

  setStartingPlayer(playerId) {
    const playerIndex = this.state.players.findIndex((p) => p?.id === playerId);
    if (playerIndex !== -1) {
      this.state.currentTurn = playerIndex;
    }
  }

  endGame() {
    const winner = this.state.players.find(
      (p) => p?.cardList && p.cardList.length > 0
    );
    if (winner) {
      winner.money += 100; // Donne 100 unités d'argent au vainqueur
      this.state.log.push(
        `${winner.login} a gagné la partie et reçoit 100 unités d'argent!`
      );
    }
  }

  isGameOver() {
    if (this.state.players.some((p) => p?.cardList.length === 0)) {
      this.endGame();
      return true;
    }
    return false;
  }

  toString() {
    return `Game ${this.id} - Players: ${this.state.players
      .map((p) => (p ? p.login : "empty"))
      .join(", ")}`;
  }
}
