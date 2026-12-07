export default class UserInfo {
  constructor({ nameSelector, descSelector }) {
    this._name = document.querySelector(nameSelector);
    this._about = document.querySelector(descSelector);
  }

  getUserInfo() {
    return {
      name: this._name.textContent,
      about: this._about.textContent,
    };
  }

  setUserInfo(data) {
    this._name.textContent = data.name;
    this._about.textContent = data.about;
  }
}
