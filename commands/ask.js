import { SlashCommandBuilder } from "discord.js";
import { getAIResponse } from "../AI/gemini.js";

export default {
  data: new SlashCommandBuilder()
    .setName("ask")
    .setDescription("Ask Nostradamus something")
    .addStringOption((option) =>
      option
        .setName("question")
        .setDescription("Write your question")
        .setRequired(true),
    ),
  async execute(interaction, channel) {
    await interaction.reply({
      content: "Processing...",
    });
    await interaction.channel.sendTyping();

    const response = await getAIResponse(
      interaction.options._hoistedOptions[0].value,
    );

    const MAX_LENGTH = 2000;

    for (let i = 0; i < response.length; i += MAX_LENGTH) {
      const chunk = response.substring(i, i + MAX_LENGTH);
      await interaction.channel.send({ content: chunk });
    }
  },
};
