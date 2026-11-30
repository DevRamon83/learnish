import { messageModel } from "../models/messages.js";
import { userModel } from "../models/user.js";

const idChecker = async (data) => {
  const { receiverID, senderID } = data;
  try {
    const users = await userModel.find({
      _id: { $in: [receiverID, senderID] },
    });
    const sender =
      users.find((u) => u._id.toString() === senderID.toString()) ?? null;
    const receiver =
      users.find((u) => u._id.toString() === receiverID.toString()) ?? null;

    return { sender, receiver };
  } catch (err) {
    return false;
  }
};

const createMessage = async (message) => {
  try {
    const newMessage = await messageModel.create(message);
    return newMessage;
  } catch (err) {
    return null;
  }
};

const receiverOffline = async (data) => {
  const { receiver, senderName } = data;
  try {
    if (!receiver.unreadMessages.includes(senderName)) {
      receiver.unreadMessages.push(senderName);
      await receiver.save();
    }
  } catch (err) {
    console.error("Errore notifica offline:", err);
  }
};

export const workOnDb = async (data, key) => {
  switch (key) {
    case "userExist":
      return await idChecker(data);
    case "newMessage":
      return await createMessage(data);
    case "receiverOffline":
      return await receiverOffline(data);
    default:
      return false;
  }
};

export const sendMessage = (io, connectedUsers, data) => {
  const { receiverID } = data;

  const recipient = connectedUsers.get(receiverID);

  if (recipient) {
    io.to(recipient.socketId).emit("received_msg", data);
  }

  return recipient;
};

const invalidTeacher = (receiver, senderID) => {
  if (!receiver.students) return true;

  return !receiver.students.includes(senderID);
};

const invalidStudent = (receiver, senderID) => {
  if (!receiver.teacher || !receiver.teacher.id) return true;
  return receiver.teacher.id.toString() !== senderID;
};

export const validReceiver = async (data, securityCache) => {
  const { receiver, sender } = data;

  if (!receiver || !sender) return { error: "user404" };
  const receiverType = receiver.userType;
  const senderType = sender.userType;

  if (senderType === "teacher" && invalidStudent(receiver, sender._id)) {
    return { error: "notYourStudent" };
  } else if (senderType === "teacher") {
    return { error: false };
  }

  if (receiverType === "teacher" && invalidTeacher(receiver, sender._id)) {
    const banUser = { securityCache, senderID: sender._id };
    await banFromSocket(null, banUser);
    return { error: "banIt" };
  } else if (receiverType === "teacher") {
    return { error: false };
  }

  const senderTeacher = sender?.teacher?.username;
  const receiverTeacher = receiver?.teacher?.username;

  if (senderTeacher !== receiverTeacher) {
    return { error: "noClassmate" };
  }

  const senderClassroom = sender?.classroom;
  const receiverClassroom = receiver?.classroom;

  if (
    !senderClassroom ||
    !receiverClassroom ||
    senderClassroom.length === 0 ||
    receiverClassroom.length === 0
  ) {
    return { error: "noClassmate" };
  }

  const senderBadge = senderClassroom.join("-");
  const receiverBadge = receiverClassroom.join("-");

  if (senderBadge !== receiverBadge) {
    return { error: "noClassmate" };
  }

  return { error: false };
};
