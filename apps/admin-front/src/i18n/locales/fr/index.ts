export default {
  translation: {
    form: {
      errors: {
        global: "Une erreur est survenue. Merci de réessayer plus tard.",
        required: "Ce champ est obligatoire.",
        email: {
          invalid: "L'email n'est pas valide.",
        },
      },
      actions: {},
      setup: {
        fields: {
          name: {
            label: "Nom",
            placehoder: "Jeanne Dupont",
          },
          email: {
            label: "Email",
            placeholder: "jeanne.dupont@email.com",
          },
          password: {
            label: "Mot de passe",
          },
          submit: "Envoyer",
        },
      },
      signin: {
        fields: {
          email: {
            label: "Email",
            placeholder: "jeanne.dupont@email.com",
          },
          password: {
            label: "Mot de passe",
          },
          submit: "Envoyer",
        },
      },
      new: {
        title: "Créer un nouveau formulaire",
        fields: {
          name: {
            label: "Nom",
            placehoder: "Ex. Votre nouveau projet",
          },
          submit: "Créer",
        },
      },
    },
    actions: {
      newForm: "Créer formulaire",
    },
  },
};
