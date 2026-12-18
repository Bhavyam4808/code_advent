import { App } from "@slack/bolt" ;
import { config } from "dotenv" ;

config();

const app= new App({
    token : process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({event, say})=> {
        if(event.channel===process.env.CHANNEL_ID){
            await say(`Welcome to the hood <@${event.user}>`)
        }
    })

    app.message("lord", async({message, say})=> {
        if("user" in message && message.user){
            await say(`ahmm You mean Bhavyam? <@${message.user}> `);
        }
    })

    app.message(/^(hi|hello|hey)\b/i, async ({ message, say })=>{
        if("user" in message && message.user){
            await say(`Hey <@${message.user}>! How's it going? 👋`);
        }
    })
    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();