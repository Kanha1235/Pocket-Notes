import { createGroupSchema } from "./createGroupSchema";

export async function validateForm(newGroup,setErrors) {
  try {
    await createGroupSchema.validate(newGroup, {
      abortEarly: false   // important → collect all errors
    });

    setErrors({});
    return true;

  } catch (validationError) {

    const formattedErrors = {};

    validationError.inner.forEach((error) => {
      formattedErrors[error.path] = error.message;
    });

    setErrors(formattedErrors);
    return false;
  }
}

 
