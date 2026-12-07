import api from "../components/Api.js";
import Card from "../components/Card.js";
import {
  FormValidator,
  resetFormValidation,
} from "../components/FormValidator.js";
import PopupWithConfirmation from "../components/PopupWithConfirmation.js";
import PopupWithForm from "../components/PopupWithForm.js";
import PopupWithImage from "../components/PopupWithImage.js";
import Section from "../components/Section.js";
import UserInfo from "../components/UserInfo.js";

const config = {
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
  inactiveButtonClass: "popup__button_disabled",
};

api
  .getApiUserInfo()
  .then((result) => {
    userInfo.setUserInfo(result);
    document.querySelector(".profile__image").src = result.avatar;
  })
  .catch((err) => {
    console.error(err);
  });

let cardSection;

api
  .getInitialCards()
  .then((result) => {
    cardSection = new Section(
      {
        items: result,
        renderer: renderCard,
      },
      ".cards__list",
    );
    cardSection.renderItems();
  })
  .catch((err) => {
    console.error(err);
  });

// Edit Profile Modal

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  descSelector: ".profile__description",
});

const editProfilePopup = document.querySelector("#edit-popup");
const editProfileInput = {
  name: editProfilePopup.querySelector(".popup__input.popup__input_type_name"),
  about: editProfilePopup.querySelector(
    ".popup__input.popup__input_type_description",
  ),
};

function sendEditProfileForm() {
  const editProfileInputValues = {
    name: editProfileInput.name.value,
    about: editProfileInput.about.value,
  };

  editProfileForm.renderLoading(true);

  return api
    .patchProfileEdit(editProfileInputValues)
    .then((result) => {
      userInfo.setUserInfo({
        name: result.name,
        about: result.about,
      });
    })
    .then(() => {
      this.close();
    })
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      editProfileForm.renderLoading(false);
    });
}

const editProfileForm = new PopupWithForm(
  sendEditProfileForm,
  "#edit-popup",
  config.submitButtonSelector,
);

editProfileForm.setEventListeners();

function openEditProfile() {
  resetFormValidation(editProfileForm._form, config);

  const userData = userInfo.getUserInfo();
  editProfileInput.name.value = userData.name;
  editProfileInput.about.value = userData.about;

  editProfileForm.open();
}

const editProfileBtn = document.querySelector(".profile__edit-button");

editProfileBtn.addEventListener("click", function () {
  openEditProfile();
});

// Card rendering

function renderCard(item) {
  const card = new Card(
    item.name,
    item.link,
    item._id,
    "#card-template",
    () => {
      cardImagePopup.open(item.name, item.link);
    },
    ({ isLiked, _id, likeButton }) => {
      const request = isLiked ? api.unlikeCard(_id) : api.likeCard(_id);

      request
        .then((result) => {
          likeButton.classList.toggle(
            "card__like-button_is-active",
            result.isLiked,
          );
        })
        .catch((err) => {
          console.error(err);
        });
    },
    (_id, cardElement) => {
      confirmationPopup._cardId = _id;
      confirmationPopup._cardElement = cardElement;
      confirmationPopup.open();
    },
    item.isLiked,
  );

  return card.getCardElement();
}

// New Card Modal

function sendCardForm(inputValues) {
  newCardForm.renderLoading(true);

  return api
    .getNewCard({
      name: inputValues["place-name"],
      link: inputValues["link"],
    })
    .then((result) => {
      cardSection.addItem(renderCard(result));
    })
    .then(() => {
      this.close();
    })
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      newCardForm.renderLoading(false);
    });
}

const newCardForm = new PopupWithForm(
  sendCardForm,
  "#new-card-popup",
  config.submitButtonSelector,
);

newCardForm.setEventListeners();

function openNewCardForm() {
  resetFormValidation(newCardForm._form, config);
  newCardForm.open();
}

const newCardBtn = document.querySelector(".profile__add-button");

newCardBtn.addEventListener("click", openNewCardForm);

// Card Image Popup

const cardImagePopup = new PopupWithImage("#image-popup");

cardImagePopup.setEventListeners();

// Form Validator

const forms = document.querySelectorAll(".popup__form");

forms.forEach((form) => {
  const formValidator = new FormValidator(config, form);
  formValidator.setEventListeners();
});

// Confirmation Popup

function sendConfirmation(cardId, cardElement) {
  api
    .deleteCard(cardId)
    .then(() => {
      confirmationPopup.close();
      cardElement.remove();
    })
    .catch((err) => {
      console.error(err);
    });
}

const confirmationPopup = new PopupWithConfirmation(
  sendConfirmation,
  "#confirmation-popup",
);

confirmationPopup.setEventListeners();

// Change Profile Picture Popup

const avatar = document.querySelector(".profile__image");

function sendAvatarPicture(inputValue) {
  changeAvatarForm.renderLoading(true);

  api
    .patchProfileAvatar({ link: inputValue.link })
    .then((res) => {
      avatar.src = res.avatar;
    })
    .then(() => {
      this.close();
    })
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      changeAvatarForm.renderLoading(false);
    });
}

const changeAvatarForm = new PopupWithForm(
  sendAvatarPicture,
  "#update-avatar-popup",
  config.submitButtonSelector,
);

changeAvatarForm.setEventListeners();

const avatarEditIcon = document.querySelector(".profile__image-hover");

function openAvatarForm() {
  resetFormValidation(changeAvatarForm._form, config);
  changeAvatarForm.open();
}

avatarEditIcon.addEventListener("click", openAvatarForm);
