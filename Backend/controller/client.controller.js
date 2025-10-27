import client from "../model/client.model.js";
import { sendMail } from "../email.js";
export const hello = (req, res) => {
  return res.json("hello world");
};

export const addClient = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const exitClient = await client.findOne({
      email,
    });
    if (exitClient) {
      return res.status(401).json({ message: "you are allready registered" });
    }
    const Addclient = new client({
      name: name,
      email: email,
      subject: subject,
      message: message,
    });
    await Addclient.save();
    await sendMail(name, email, subject, message);
   return  res.status(200).json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
