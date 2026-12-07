export default class Card {
  constructor(
    name,
    link,
    id,
    templateSelector,
    handleCardClick,
    handleLikeClick,
    handleDeleteClick,
    isLiked = false,
  ) {
    this.name = name;
    this.link = link;
    this._id = id;
    this.templateSelector = templateSelector;
    this._handleCardClick = handleCardClick;
    this._handleLikeClick = handleLikeClick;
    this._handleDeleteClick = handleDeleteClick;
    this._isLiked = isLiked;
  }

  _generateMarkup() {
    const cardElement = document
      .querySelector(this.templateSelector)
      .content.querySelector(".card")
      .cloneNode(true);
    const cardImage = cardElement.querySelector(".card__image");
    const cardTitle = cardElement.querySelector(".card__title");
    const likeButton = cardElement.querySelector(".card__like-button");

    cardImage.src = this.link;
    cardImage.alt = this.name;
    cardTitle.textContent = this.name;
    if (this._isLiked) {
      likeButton.classList.add("card__like-button_is-active");
    }

    return cardElement;
  }

  _handleLikeButtonClick(likeButton) {
    const isLiked = likeButton.classList.contains(
      "card__like-button_is-active",
    );

    this._handleLikeClick({
      isLiked,
      _id: this._id,
      likeButton,
    });
  }

  _handleDeleteButtonClick(cardElement) {
    this._handleDeleteClick(this._id, cardElement);
  }

  _removeCard(cardElement) {
    cardElement.remove();
  }

  _handleCardImageClick() {
    this._handleCardClick(this.name, this.link);
  }

  _setEventListeners(cardElement) {
    const likeButton = cardElement.querySelector(".card__like-button");

    likeButton.addEventListener("click", () => {
      this._handleLikeButtonClick(likeButton);
    });

    const deleteButton = cardElement.querySelector(".card__delete-button");

    deleteButton.addEventListener("click", () => {
      this._handleDeleteButtonClick(cardElement);
    });

    const cardImage = cardElement.querySelector(".card__image");

    cardImage.addEventListener("click", () => {
      this._handleCardImageClick();
    });

    return cardElement;
  }

  getCardElement() {
    const cardElement = this._generateMarkup();
    this._setEventListeners(cardElement);
    return cardElement;
  }
}
