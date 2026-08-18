import {wrappedHack, wrappedSleep} from "WatchDog/src/Utils/Wrappers.js"


/** @param {NS} ns */
export async function main(ns) {

    // Notice that this file does not need to be .jsx
    // .js works just fine too!
    ns.ui.openTail()

    ns.print("About to sleep for 10 seconds. Look at the watchdog console and see for yourself!")
    await wrappedSleep(ns, 10000)

    ns.tprint("Done sleeping! Now I am going to hack in a couple of seconds (notice that you can still use regular sleep too! All regular functions still exist")
    await ns.sleep(5000)
    await wrappedHack(ns, "foodnstuff", "Watch me hack...")
    
    ns.tprint("Done hacking! Will close in 10 seconds...")
    await wrappedSleep(ns, 10000, "Closing soon...")
}
