// Where the form server lives when the website is published somewhere other than the server itself
// (for example on Google AI Studio, with the Express server running separately behind ngrok or on a cloud host).
// Change this one line when the server moves. VITE_API_URL, if set at build time, wins.
export const FORM_SERVER_URL = 'https://hammock-rover-stabilize.ngrok-free.dev';
