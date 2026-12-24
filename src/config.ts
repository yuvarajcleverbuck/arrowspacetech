// Where the form server lives when the website is published somewhere other than the server itself
// (for example on Google AI Studio, with the Express server running separately behind ngrok or on a cloud host).
// Change this one line when the server moves. VITE_API_URL, if set at build time, wins.
export const FORM_SERVER_URL = 'https://hammock-rover-stabilize.ngrok-free.dev';

// The Google Apps Script web app that sends the forms (see apps-script/README.md). It ends in /exec.
// While this is empty, the forms use the Express server above.
export const APPS_SCRIPT_URL: string = 'https://script.google.com/macros/s/AKfycbwOZEeZE05I-TxWU6NCKY8St_Z9cgGJZWC62bk-InF7C56fGhxkjSWELZ8k2svQZkSKSA/exec';
