
const client = new Appwrite.Client();

client
  .setEndpoint("https://nyc.cloud.appwrite.io/v1")
  .setProject("6b1a804b002fd7c27c3d");

const account = new Appwrite.Account(client);
const tablesDB = new Appwrite.TablesDB(client);

const DATABASE_ID = "6b1a80b50008ee1f1234";
const TABLE_ID = "6b1a810b0005ed992335";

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

async function loadAllRatings() {
  await ready;

  let allRows = [];
  let offset = 0;
  const pageSize = 100;

  while (true) {
    const response = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
      queries: [
        Appwrite.Query.limit(pageSize),
        Appwrite.Query.offset(offset)
      ]
    });

    allRows = allRows.concat(response.rows);

    if (response.rows.length < pageSize) {
      break;
    }

    offset += pageSize;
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
    tableId: TABLE_ID,
    queries: [
      Appwrite.Query.equal("gameId", gameId),
      Appwrite.Query.equal("userId", currentUser.$id),
      Appwrite.Query.limit(1)
    ]
  });

  if (existing.rows.length > 0) {
    const row = existing.rows[0];

    return await tablesDB.updateRow({
      databaseId: DATABASE_ID,
      tableId: TABLE_ID,
      rowId: row.$id,
      data: {
        rating: rating
      }
    });
  }

  return await tablesDB.createRow({
    databaseId: DATABASE_ID,
    tableId: TABLE_ID,
    rowId: Appwrite.ID.unique(),
    data: {
      gameId: gameId,
      userId: currentUser.$id,
      rating: rating
    },
    permissions: [
      Appwrite.Permission.read(Appwrite.Role.any()),
      Appwrite.Permission.update(
        Appwrite.Role.user(currentUser.$id)
      )
    ]
  });
}

window.PRMRatings = {
  ready: ready,
  loadAll: loadAllRatings,
  save: saveGameRating
};

console.log("PRM Ratings system initialized!");
