const generator = require('generate-password');

function generateRandomPassword() {
  const password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    excludeAmbiguousCharacters: false
  });
  
  return password;
}

const randomPassword = generateRandomPassword();
console.log('Generated Password:', randomPassword);
