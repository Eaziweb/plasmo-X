import mongoose from "mongoose";

const fixDatabase = async () => {
  try {
    const db = mongoose.connection.db;

    if (!db) {
      throw new Error("Database not ready yet");
    }

    console.log("🛠️ Running DB fix...");

    try {
      await db.collection("users").dropIndex("memberID_1");
      console.log("✅ Dropped memberID_1 index");
    } catch (err) {
      console.log("ℹ️ No memberID_1 index found");
    }

    await db.collection("users").updateMany(
      { memberID: null },
      { $unset: { memberID: "" } }
    );

    console.log("🧹 Cleaned null memberID fields");

    console.log("🎉 DB Fix Completed");

  } catch (error) {
    console.error("❌ DB Fix Failed:", error);
  }
};

export default fixDatabase;