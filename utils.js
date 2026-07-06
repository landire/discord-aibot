import path from "node:path";
import fs from "node:fs";
import { pathToFileURL } from "node:url";

export async function useCommands(callback) {
  const foldersPath = path.join(import.meta.dirname, "commands");
  const folderURL = pathToFileURL(foldersPath);
  const commandFolders = fs.readdirSync(foldersPath);

  for (const file of commandFolders) {
    const fileURL = `${folderURL.href}/${file}`;
    const command = await import(fileURL);

    if ("data" in command.default && "execute" in command.default) {
    //   client.commands.set(command.default.data.name, command.default);
      callback(command)
    } else {
      console.log(
        `[WARNING] The command at ${commandFolders} is missing a required "data" or "execute" property.`,
      );
    }
  }
}
