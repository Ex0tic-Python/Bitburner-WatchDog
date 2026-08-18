import {buildInitialGUI, addNode, removeNode, nodeProgress} from "./src/GUI/GUIBuilder.jsx"

let tracked_nodes = []

/** @param {NS} ns */
export async function main(ns) {

    // Check all scripts running, and determine if one is a watchdog that isn't this one
    // IMPLEMENTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT

    // Clear all port 1 data as it is outdated
    // IMPLEMENTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT
    const port = ns.getPortHandle(1)
    while (true) {
        const read_data = port.read()
        if (read_data == "NULL PORT DATA") {
            // Port 1 clear, break
            break
        }
    }

    ns.tprint("Watchdog launched.")
    ns.disableLog("ALL")
    buildInitialGUI(ns)
    ns.ui.openTail()
    tracked_nodes = []  // I am under the impression sometimes it stores data just because, don't touch

    // Main Loop
    while (true) {

        // Cull unneeded nodes
        await verifyNodes(ns)
        
        // First, check for new data that needs to be handled
        while (true) {
            const data = port.read()
            if (data == "NULL PORT DATA") {
                // No new data, continue main loop
                break
            }
            // Handle new port data

            await processPortData(ns, data)
        }

        // Update remaining nodes
        await updateNodes(ns)

        await ns.sleep(1000)
    }
}

/** @param {NS} ns */
async function processPortData(ns, data) {
    // New data was posted, first figure out what it is
    data = JSON.parse(data)
    if (data["EVENT TYPE"] == "REGISTER") {
        delete data["EVENT TYPE"]  // Remove unneccesary data
        // Data wants to register a new node, do it
        const new_node = nodeProgress(ns, data)
        await addNode(ns, new_node, data["PID"])
        tracked_nodes.push(data)
    }
    // As of right now, all port 1 data will be register events. Might change in future
}

/** @param {NS} ns */
async function verifyNodes(ns) {
    // Changing an array you are iterating over is bad practice
    let new_tracked_nodes = []

    // Iterate through tracked nodes, remove the unneeded ones from new_tracked_nodes
    for (const node_data of tracked_nodes) {
        // Verify the node is still active
        const result = ns.isRunning(node_data["PID"])
        if (result == false) {
            // Not alive, get rid of it
            await removeNode(ns, node_data["PID"])
            continue
        }

        // Verify the node hasn't expired because it completed
        if (node_data["DATA"]["Time Elapsed"] == (node_data["DATA"]["Time Required"])) {
            await removeNode(ns, node_data["PID"])
            continue
        }
        new_tracked_nodes.push(node_data)
    }
    tracked_nodes = structuredClone(new_tracked_nodes)  // Save the new culled list
}

/** @param {NS} ns */
async function updateNodes(ns) {
    const doc = globalThis["document"]
    for (const node of tracked_nodes) {
        const node_data = node["DATA"]
        node_data["Time Elapsed"] += 1

        const progress_bar = doc.getElementById(`${node["PID"]}-Progress-Bar`)
        const progress_percentage = doc.getElementById(`${node["PID"]}-Progress-Percentage`)
        const progress_info = doc.getElementById(`${node["PID"]}-Progress-Info`)

        progress_bar.value = node_data["Time Elapsed"]
        progress_percentage.textContent = `${Math.floor((node_data["Time Elapsed"] / node_data["Time Required"]) * 100)}%`
        progress_info.textContent = `${node_data["Time Required"] - node_data["Time Elapsed"]}s remaining...`
    }
}
