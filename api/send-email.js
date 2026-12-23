import { handleEmailApiRequest } from '../server/brevoMailer.mjs';

export default async function handler(req, res) {
  return handleEmailApiRequest(req, res);
}
