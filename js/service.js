export const validateEmail = (email) => {
    const sanitizedEmail = email.trim().toLowerCase();
    if (sanitizedEmail.length === 0) return "REQUIRED"; 
    const moldeEmail = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
    if (moldeEmail.test(sanitizedEmail)){
        return true; 
    }else{
        return "INVALID_FORMAT"
    };
      
};

export const validateName = (name) => {
    const sanitizedName = name.trim()    
    if (sanitizedName.length === 0) return "REQUIRED";
    const moldeNome = /^[A-Za-zÀ-ÿ\s]{3,120}$/;
    if (moldeNome.test(sanitizedName)){
        return true; 
    }else{
        return "INVALID_FORMAT"
    }
};

export const validatePhone = (phone) => {
    const sanitizedPhone = phone.replace(/\s+/g, "");
    if (sanitizedPhone.length === 0) return "REQUIRED";
    const moldePhone = /^[0-9]{10,13}$/;
    if (moldePhone.test(sanitizedPhone)) {
        return true; 
    } else{
        return "INVALID_FORMAT";
    }
};

export const validateCity = (city) => {
    const sanitizedCity = city.trim()
    if (sanitizedCity.length === 0) return "REQUIRED";
    const moldeCity = /^[A-Za-zÀ-ÿ\s]{2,120}$/;
    if (moldeCity.test(sanitizedCity)){
        return true; 
    }else{
        return "INVALID_FORMAT";
    }
};

export const isValidForm = (clientData) => {
<<<<<<< Updated upstream
    /*console.log({
        email: validateEmail(clientData.email),
        nome: validateName(clientData.name),
        celular: validatePhone(clientData.phone),
        cidade: validateCity(clientData.city)
    });*/
=======
>>>>>>> Stashed changes
    const erros = {};
    const emailResult = validateEmail(clientData.email)
    const nameResult = validateName(clientData.name);
    const phoneResult = validatePhone(clientData.phone);
    const cityResult = validateCity(clientData.city);
<<<<<<< Updated upstream
    if()
=======
    
    if (emailResult !== true) erros.email = emailResult;
    if (nameResult !== true) erros.name = nameResult;
    if (phoneResult !== true) erros.phone = phoneResult;
    if (cityResult !== true) erros.city = cityResult;

    return erros;
>>>>>>> Stashed changes
};