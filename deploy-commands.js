import { REST, Routes } from "discord.js";
import config from "./config.json" with { type: "json" };
import { useCommands } from "./utils.js";

const commands = [];

await useCommands((command) => commands.push(command.default.data.toJSON()));

const rest = new REST().setToken(config.discordApiToken);

(async () => {
  try {
    console.log(
      `Started refreshing ${commands.length} application (/) commands.`,
    );

    const data = await rest.put(Routes.applicationCommands(config.appId), {
      body: commands,
    });

    console.log(
      `Successfully reloaded ${data.length} application (/) commands.`,
    );
  } catch (error) {
    console.error(error);
  }
})();
