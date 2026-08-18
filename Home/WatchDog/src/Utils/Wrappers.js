/** @param {NS} ns */
export async function wrappedSleep(ns, time_to_sleep, action_prompt=`Sleeping...`) {
    const port = ns.getPortHandle(1)
    const script = ns.getRunningScript()

    // Check if a watchdog is active anywhere
    // IMPLEMENT

    for (let i = 0; 0 <= 5; i++) {
        const result = port.tryWrite(
            `{"EVENT TYPE":"REGISTER","Name":"${script.filename}","PID":${script.pid},"Server":"${script.server}","DATA":{"Action Prompt":"${action_prompt}","Time Required":${Math.round(time_to_sleep/1000)},"Time Elapsed":0}}`
        )
        if (result == true) {
            await ns.sleep(time_to_sleep)
            return true
        }
        // Failed to write data, wait half a second and retry
        await ns.sleep(500)

    }
    // Wasn't able to write data after 5 tries, return
    return false
}

/** @param {NS} ns */
export async function wrappedHack(ns, target, action_prompt=`Hacking ${target}...`, threads=ns.getRunningScript().threads, stock=false, additionalMsec=0) {
    const port = ns.getPortHandle(1)
    const script = ns.getRunningScript()

    // Check if a watchdog is active anywhere
    // IMPLEMENT

    for (let i = 0; 0 <= 5; i++) {
        const result = port.tryWrite(
            `{"EVENT TYPE":"REGISTER","Name":"${script.filename}","PID":${script.pid},"Server":"${script.server}","DATA":{"Action Prompt":"${action_prompt}","Time Required":${Math.round(ns.getHackTime(target)/1000)+Math.round(additionalMsec/1000)},"Time Elapsed":0}}`
        )
        if (result == true) {
            await ns.hack(target, threads, stock, additionalMsec)
            return true
        }
        // Failed to write data, wait half a second and retry
        await ns.sleep(500)

    }
    // Wasn't able to write data after 5 tries, return
    return false
}

/** @param {NS} ns */
export async function wrappedGrow(ns, target, action_prompt=`Growing ${target}...`, threads=ns.getRunningScript().threads, stock=false, additionalMsec=0) {
    const port = ns.getPortHandle(1)
    const script = ns.getRunningScript()

    // Check if a watchdog is active anywhere
    // IMPLEMENT

    for (let i = 0; 0 <= 5; i++) {
        const result = port.tryWrite(
            `{"EVENT TYPE":"REGISTER","Name":"${script.filename}","PID":${script.pid},"Server":"${script.server}","DATA":{"Action Prompt":"${action_prompt}","Time Required":${Math.round(ns.getGrowTime(target)/1000)+Math.round(additionalMsec/1000)},"Time Elapsed":0}}`
        )
        if (result == true) {
            await ns.grow(target, threads, stock, additionalMsec)
            return true
        }
        // Failed to write data, wait half a second and retry
        await ns.sleep(500)

    }
    // Wasn't able to write data after 5 tries, return
    return false
}

/** @param {NS} ns */
export async function wrappedWeaken(ns, target, action_prompt=`Weakening ${target}...`, threads=ns.getRunningScript().threads, stock=false, additionalMsec=0) {
    const port = ns.getPortHandle(1)
    const script = ns.getRunningScript()

    // Check if a watchdog is active anywhere
    // IMPLEMENT

    for (let i = 0; 0 <= 5; i++) {
        const result = port.tryWrite(
            `{"EVENT TYPE":"REGISTER","Name":"${script.filename}","PID":${script.pid},"Server":"${script.server}","DATA":{"Action Prompt":"${action_prompt}","Time Required":${Math.round(ns.getWeakenTime(target)/1000)+Math.round(additionalMsec/1000)},"Time Elapsed":0}}`
        )
        if (result == true) {
            await ns.weaken(target, threads, stock, additionalMsec)
            return true
        }
        // Failed to write data, wait half a second and retry
        await ns.sleep(500)

    }
    // Wasn't able to write data after 5 tries, return
    return false
}


/* Formats for stuff

REGISTER Data Format
{
    "EVENT TYPE": "REGISTER",
    "Name": "${script.filename}",
    "PID": ${script.pid},
    "Server": "${script.server}",
    "DATA": {
        "Action Prompt": "${action_prompt}",
        "Time Required": ${Math.round(ns.getHackTime(target) / 1000) + Math.round(additionalMsec / 1000)},
        "Time Elapsed": 0
    }
}

*/
