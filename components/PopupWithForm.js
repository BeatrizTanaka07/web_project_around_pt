import Popup from "./Popup.js";

export default class PopupWithForm extends Popup {
  constructor(sendForm, popupSelector, submitButtonSelector) {
    super(popupSelector);
    this._sendForm = sendForm;
    this._inputList = this._popup.querySelectorAll(".popup__input");
    this._handleFormSubmit = this._handleFormSubmit.bind(this);
    this._form = this._popup.querySelector(".popup__form");
    this._submitButton = this._popup.querySelector(submitButtonSelector);
    this._loadingText = "Carregando...";
    this._originalText = this._submitButton.textContent;
  }

  _getInputValues() {
    const inputValues = {};

    this._inputList.forEach((input) => {
      inputValues[input.name] = input.value;
    });

    return inputValues;
  }

  _handleFormSubmit(evt) {
    evt.preventDefault();
    const inputValues = this._getInputValues();
    if (!this._form.checkValidity()) {
      return;
    } else {
      this._sendForm(inputValues);
    }
  }

  renderLoading(isLoading) {
    this._submitButton.disabled = isLoading;
    this._submitButton.textContent = isLoading
      ? this._loadingText
      : this._originalText;
  }

  setEventListeners() {
    super.setEventListeners();
    this._form.addEventListener("submit", this._handleFormSubmit);
  }

  close() {
    this._form.reset();
    super.close();
  }
}
