/**
 * Someone has joined your game! Create joinMessage to return their username followed by " has joined!". For "Nova", return "Nova has joined!".

Examples
joinMessage("Nova") // "Nova has joined!"

joinMessage("Pixel_7") // "Pixel_7 has joined!"

joinMessage("x") // "x has joined!"
 */
function joinMessage(username) {
  if (typeof username !== 'string') {
    throw new Error('username should be a string');
  }
  return `${username} has joined!`;
}
