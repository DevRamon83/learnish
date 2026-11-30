const getMessageSenderPic = (user) => {
  if (!user || user.unreadMessages.length === 0) return;
  if (user.type === "teacher") {
    const studentData = user.studentsList.filter(
      (student) => student.username === user.unreadMessages[0],
    );

    return studentData[0].profilePic;
  }

  const dataPic = {
    bucketImg: "users",
    fileName: `avatar_${user.teacherData.id}.webp`,
    storage: "supabase",
  };

  const sender = user.unreadMessages[0];

  const teacher = user.teacherData.username;
  if (teacher === sender) {
    dataPic.fileName = `avatar_${user.teacherData.id}.webp`;
    return dataPic;
  }

  const senderData = user.studentsList.find((user) => user.username === sender);
  dataPic.fileName = `avatar_${senderData._id}.webp`;

  return dataPic;
};

export default getMessageSenderPic;
