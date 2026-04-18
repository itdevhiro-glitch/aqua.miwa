require('dotenv').config();
const { 
  Client, 
  GatewayIntentBits, 
  EmbedBuilder 
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

client.once('ready', () => {
  console.log(`Bot jalan sebagai ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {
  const channel = member.guild.channels.cache.find(
    ch => ch.name === 'welcome'
  );

  if (!channel) return;

  const embed = new EmbedBuilder()
    .setColor('#00bfff') // deep sea vibe
    .setTitle('🌊 Welcome to Aqua Academy')
    .setDescription(`Halo ${member}, selamat datang di server!`)
    .addFields(
      { name: '📚 Mulai Belajar', value: 'Cek channel rules & pilih role kamu!' },
      { name: '🚀 Explore', value: 'Ikuti diskusi & sharing bareng komunitas' }
    )
    .setThumbnail(member.user.displayAvatarURL())
    .setFooter({ text: 'Aqua Academy System' })
    .setTimestamp();

  channel.send({ embeds: [embed] });
});

client.login(process.env.TOKEN);