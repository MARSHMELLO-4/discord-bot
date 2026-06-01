//discord bot 

const {Client, GatewayIntentBits} = require("discord.js")


const client = new Client({ intents : [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent ] }); 
//can create guilds and can create messages


client.on('messageCreate', message => {
    console.log(message.content);
})


client.on('messageCreate',(message) => {
    if(message.author.bot) return;  
    if(message.content.startsWith('create')){
        const url = message.content.split('create')[1];
        return message.reply({
            content : `Generating short url for : ${url}`,
        })
    }
    message.reply(
    {
        content :'Hi from bot'
    }
    )
})

client.on('interactionCreate', (interaction) => {
    console.log(interaction);
    interaction.reply("pong");
})


client.login(DISCORD_TOKEN);