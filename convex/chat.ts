import {query, mutation} from "./_generated/server";
import {convexToJson, v} from "convex/values";

export const sendMessage = mutation({
    args: {
        user: v.string(),
        body: v.string(),
    },
    returns: v.null(),
    handler: async (ctx, args) => {
        console.log("This TS function is running on the server.");
        await ctx.db.insert("messages", {
            user: args.user,
            body: args.body,
        });
    },
});

export const getMessages = query({
    args: {},
    returns: v.array(
        v.object({
            _id: v.id("messages"),
            _creationTime: v.number(),
            user: v.string(),
            body: v.string(),
        })
    ),
    handler: async (ctx, args) => {
        // Get most recent messages first
        const messages = await ctx.db.query("messages").order("desc").take(50);

        // Reverse the list so that it is in chronological order
        return messages.reverse();
    },
});