const mongoose = require("mongoose");
const Repository = require("./models/Repository");

async function fixTest2Repo() {
  try {
    await mongoose.connect("mongodb://localhost:27017/gitflow", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("Connected to MongoDB");

    // Find test2 repository
    const repo = await Repository.findOne({ name: "test2" });

    if (!repo) {
      console.log("test2 repository not found");
      return;
    }

    console.log("Found test2 repository:", repo._id);
    console.log("Current giteaOwner:", repo.giteaOwner);

    // Update giteaOwner field
    repo.giteaOwner = "Skryyyy";
    repo.cloneUrl = "http://localhost:3000/Skryyyy/test2.git";
    await repo.save();

    console.log("✅ Updated test2 repository with giteaOwner=Skryyyy");
    console.log("Updated repo:", {
      name: repo.name,
      giteaOwner: repo.giteaOwner,
      cloneUrl: repo.cloneUrl,
    });

    await mongoose.connection.close();
    console.log("\nDone! Now refresh the browser and click test2 repository.");
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

fixTest2Repo();
