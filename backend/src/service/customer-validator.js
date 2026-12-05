function validateCustomerDetails(body) {
  const firstName =
    typeof body.customerFirstName === "string"
      ? body.customerFirstName.trim()
      : "";

  const lastName =
    typeof body.customerLastName === "string"
      ? body.customerLastName.trim()
      : "";

  const email =
    typeof body.customerEmail === "string"
      ? body.customerEmail.trim().toLowerCase()
      : "";

  if (firstName.length < 2 || firstName.length > 60) {
    return {
      valid: false,
      message: "Ism 2 dan 60 belgigacha bo'lishi kerak."
    };
  }

  if (lastName.length < 2 || lastName.length > 60) {
    return {
      valid: false,
      message: "Familiya 2 dan 60 belgigacha bo'lishi kerak."
    };
  }

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return {
      valid: false,
      message: "Email manzilini to'g'ri kiriting."
    };
  }

  return {
    valid: true,
    data: {
      customerFirstName: firstName,
      customerLastName: lastName,
      customerEmail: email
    }
  };
}

module.exports = {
  validateCustomerDetails
};
