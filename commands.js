const { REST, Routes } = require("discord.js");

const commands = [
  {
    name: "create",
    description: "creates a new short url",
  },
];

const rest = new REST({ version: "10" }).setToken(DISCORD_TOKEN);

async function registerCommands() {
  try {
    console.log("Started refreshing application (/) commands.");

    await rest.put(
      Routes.applicationCommands(COMMAND_CLIENT_TOKEN),
      { body: commands }
    );

    console.log("Successfully reloaded application (/) commands.");
  } catch (error) {
    console.error(error);
  }
}



registerCommands();