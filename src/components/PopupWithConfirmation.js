import Popup from "./Popup.js";

export default class PopupWithConfirmation extends Popup {
  constructor(sendForm, PopupSelector) {
    super(PopupSelector);
    this._sendForm = sendForm;
    this._handleFormSubmit = this._handleFormSubmit.bind(this);
    this._form = this._popup.querySelector(".popup__form");
    this._cardId = null;
    this._cardElement = null;
  }

  _handleFormSubmit(evt) {
    evt.preventDefault();
    this._sendForm(this._cardId, this._cardElement);
  }

  setEventListeners() {
    super.setEventListeners();
    this._form.addEventListener("submit", this._handleFormSubmit);
  }
}
