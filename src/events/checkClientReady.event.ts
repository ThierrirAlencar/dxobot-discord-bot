import { logger, Logger } from "../core/logger.ts";
import { client } from "../server.ts";
import { Client, Events, GatewayIntentBits } from 'discord.js';

/// Event to check if the client is ready to run
export const clientOnlineEvent = async(_client:Client)=>{ 
    _client.on(Events.ClientReady, readyClient => {
      logger.log(`Logged in as ${readyClient.user.tag}!`);
    });
}