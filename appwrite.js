
const client = new Appwrite.Client();

client
  .setEndpoint("https://nyc.cloud.appwrite.io/v1")
  .setProject("6b1a804b002fd7c27c3d");

const account = new Appwrite.Account(client);
const tablesDB = new Appwrite.TablesDB(client);

const DATABASE_ID = "6b1a80b50008ee1f1234";

const RATING_TABLE_ID = "6b1a810b0005ed992335";
const COMMENT_TABLE_ID = "game_comments";

let currentUser = null;

const ready = (async function () {
  try {
    try {
      currentUser = await account.get();
    } catch (error) {
      await account.createAnonymousSession();
      currentUser = await account.get();
    }

    console.log("Appwrite connected!");
    console.log("User ID:", currentUser.$id);

    return currentUser;
  } catch (error) {
    console.error("Appwrite authentication error:", error);
    throw error;
  }
})();

// =====================================
// سیستم امتیازدهی بازی‌ها
// =====================================

async function loadAllRatings() {
  await ready;

  let allRows = [];
  let offset = 0;

  while (true) {
    const response = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: RATING_TABLE_ID,
      queries: [
        Appwrite.Query.limit(100),
        Appwrite.Query.offset(offset)
      ]
    });

    allRows = allRows.concat(response.rows);

    if (response.rows.length < 100) break;

    offset += 100;
  }

  return allRows;
}

async function saveGameRating(gameId, rating) {
  await ready;

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("Invalid rating");
  }

  const existing = await tablesDB.listRows({
    databaseId: DATABASE_ID,
    tableId: RATING_TABLE_ID,
    queries: [
      Appwrite.Query.equal("gameId", gameId),
      Appwrite.Query.equal("userId", currentUser.$id),
      Appwrite.Query.limit(1)
    ]
  });

  if (existing.rows.length > 0) {
    return await tablesDB.updateRow({
      databaseId: DATABASE_ID,
      tableId: RATING_TABLE_ID,
      rowId: existing.rows[0].$id,
      data: { rating }
    });
  }

  return await tablesDB.createRow({
    databaseId: DATABASE_ID,
    tableId: RATING_TABLE_ID,
    rowId: Appwrite.ID.unique(),
    data: {
      gameId,
      userId: currentUser.$id,
      rating
    },
    permissions: [
      Appwrite.Permission.read(Appwrite.Role.any()),
      Appwrite.Permission.update(
        Appwrite.Role.user(currentUser.$id)
      )
    ]
  });
}

// =====================================
// سیستم نظرات کاربران
// =====================================

async function loadGameComments(gameId) {
  await ready;

  let allRows = [];
  let offset = 0;

  while (true) {
    const response = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: COMMENT_TABLE_ID,
      queries: [
        Appwrite.Query.equal("gameId", gameId),
        Appwrite.Query.limit(100),
        Appwrite.Query.offset(offset)
      ]
    });

    allRows = allRows.concat(response.rows);

    if (response.rows.length < 100) break;

    offset += 100;
  }

  allRows.sort((a, b) =>
    new Date(b.createdAt) - new Date(a.createdAt)
  );

  return allRows;
}

async function addGameComment(gameId, userName, comment) {
  await ready;

  userName = userName.trim();
  comment = comment.trim();

  if (!userName || userName.length > 30) {
    throw new Error("نام باید بین 1 تا 30 کاراکتر باشد.");
  }

  if (!comment || comment.length > 1000) {
    throw new Error("متن نظر باید بین 1 تا 1000 کاراکتر باشد.");
  }

  return await tablesDB.createRow({
    databaseId: DATABASE_ID,
    tableId: COMMENT_TABLE_ID,
    rowId: Appwrite.ID.unique(),
    data: {
      gameId,
      userId: currentUser.$id,
      userName,
      comment,
      createdAt: new Date().toISOString()
    },
    permissions: [
      Appwrite.Permission.read(Appwrite.Role.any()),
      Appwrite.Permission.update(
        Appwrite.Role.user(currentUser.$id)
      ),
      Appwrite.Permission.delete(
        Appwrite.Role.user(currentUser.$id)
      )
    ]
  });
}

async function editGameComment(rowId, newComment) {
  await ready;

  newComment = newComment.trim();

  if (!newComment || newComment.length > 1000) {
    throw new Error("متن نظر باید بین 1 تا 1000 کاراکتر باشد.");
  }

  const row = await tablesDB.getRow({
    databaseId: DATABASE_ID,
    tableId: COMMENT_TABLE_ID,
    rowId
  });

  if (row.userId !== currentUser.$id) {
    throw new Error("اجازه ویرایش این نظر را ندارید.");
  }

  return await tablesDB.updateRow({
    databaseId: DATABASE_ID,
    tableId: COMMENT_TABLE_ID,
    rowId,
    data: {
      comment: newComment
    }
  });
}

async function deleteGameComment(rowId) {
  await ready;

  const row = await tablesDB.getRow({
    databaseId: DATABASE_ID,
    tableId: COMMENT_TABLE_ID,
    rowId
  });

  if (row.userId !== currentUser.$id) {
    throw new Error("اجازه حذف این نظر را ندارید.");
  }

  return await tablesDB.deleteRow({
    databaseId: DATABASE_ID,
    tableId: COMMENT_TABLE_ID,
    rowId
  });
}

// =====================================
// دسترسی عمومی به سیستم‌ها
// =====================================

window.PRMRatings = {
  ready,
  loadAll: loadAllRatings,
  save: saveGameRating
};

window.PRMComments = {
  ready,
  load: loadGameComments,
  add: addGameComment,
  edit: editGameComment,
  delete: deleteGameComment
};

console.log("PRM Ratings system initialized!");
console.log("PRM Comments system initialized!");

// =====================================
// سیستم پشتیبانی آموزش فلش‌خور کردن PS2
// =====================================

const SUPPORT_TABLE_ID = "6b1fcae40018c0b9fc43";

async function loadSupportQuestions() {
  await ready;

  const response = await tablesDB.listRows({
    databaseId: DATABASE_ID,
    tableId: SUPPORT_TABLE_ID,
    queries: [
      Appwrite.Query.orderDesc("createdAt"),
      Appwrite.Query.limit(100)
    ]
  });

  return response.rows;
}

async function addSupportQuestion(userName, question) {
  await ready;

  userName = userName.trim();
  question = question.trim();

  if (!userName || userName.length > 30) {
    throw new Error("نام باید بین 1 تا 30 کاراکتر باشد.");
  }

  if (!question || question.length > 2000) {
    throw new Error("متن سؤال باید بین 1 تا 2000 کاراکتر باشد.");
  }

  return await tablesDB.createRow({
    databaseId: DATABASE_ID,
    tableId: SUPPORT_TABLE_ID,
    rowId: Appwrite.ID.unique(),
    data: {
      userId: currentUser.$id,
      userName,
      question,
      createdAt: new Date().toISOString(),
      status: "pending"
    },
    permissions: [
      Appwrite.Permission.read(Appwrite.Role.any())
    ]
  });
}

// دسترسی عمومی به سیستم پشتیبانی
window.PRMSupport = {
  ready,
  load: loadSupportQuestions,
  add: addSupportQuestion
};

console.log("PRM Support system initialized!");
