import {wrappedHack, wrappedSleep} from "WatchDog/src/Utils/Wrappers.js"


/** @param {NS} ns */
export async function main(ns) {

    // Notice that this file does not need to be .jsx
    // .js works just fine too!
    ns.ui.openTail()
    ns.disableLog("ALL")

    ns.print("About to sleep for 10 seconds. Look at the watchdog console and see for yourself!")
    await wrappedSleep(ns, 10000)

    ns.print("\n\nDone sleeping! Now I am going to hack in a couple of seconds (notice that you can still use regular sleep too! All regular functions still exist)")
    await ns.sleep(5000)
    await wrappedHack(ns, "foodnstuff", {action_prompt: "Watch me hack..."})

    ns.print("\n\nDone Hacking! Now I am going to hack again but with additional wait time of 15 seconds! (Supports additional HGWOptions like the standard version.")
    ns.print(`In this case, hacking foodnstuff would typically take about ${Math.round(ns.getHackTime("foodnstuff") / 1000)} seconds, but by using the built-in 'additionalMsec' parameter part of hack, grow, and weaken, I can wait longer!)`)
    await wrappedHack(ns, "foodnstuff", {action_prompt: "Watch me hack for longer...", additionalMsec_arg: (1000*15)})
    
    ns.print("\n\nDone hacking! Will close in 10 seconds...")
    await wrappedSleep(ns, 10000, "Closing soon...")
}
