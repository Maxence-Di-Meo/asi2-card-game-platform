function convID(sender, receiver) {
    return sender < receiver ? `${sender}_${receiver}` : `${receiver}_${sender}`;
  }

export { convID };