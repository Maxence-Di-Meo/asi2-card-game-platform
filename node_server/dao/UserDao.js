class UserDao {
  constructor() {
    this.users = [];
  }

  addUser(user) {
    this.users.push(user);
  }

  getUser({ id, socket }) {
    if (id) {
      return this.users.find((user) => user.id === id);
    }
    if (socket) {
      return this.users.find((user) => user.socket === socket);
    }
  }

  getUsers() {
    return this.users;
  }

  delUser(id) {
    this.users = this.users.filter((user) => user.id !== id);
  }
}

export default new UserDao();
