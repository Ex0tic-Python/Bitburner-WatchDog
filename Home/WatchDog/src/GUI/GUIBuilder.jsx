/** @param {NS} ns */
export async function buildInitialGUI(ns) {
    const nodes_container_style = {
        "position": "relative",
        "height": "100%",
        "minHeight": "110vh", // End my pain and suffering for eternity please,
        "display": "flex",
        "flexWrap": "wrap",
        "alignContent": "flex-start",
        "gap": "2px"
    }
    ns.printRaw( <>
        <div className="Head" />
        <div id="Nodes-Container" style={nodes_container_style} />
    </>    
    )
}

/** @param {NS} ns */
export async function addNode(ns, node_object, script_pid) {
    const doc = globalThis["document"]
    const dom = globalThis["window"].ReactDOM

    // Get 'Nodes-Container', then add a seperate react container to it
    const nodes_container = doc.getElementById("Nodes-Container")
    const react_container = doc.createElement("div")
    react_container.id = `${script_pid}-React-Container`
    nodes_container.appendChild(react_container)

    dom.render(node_object, react_container)
}

/** @param {NS} ns */
export  async function removeNode(ns, script_pid) {
    const doc = globalThis["document"]
    const node = doc.getElementById(`${script_pid}-React-Container`)
    node.remove()
}

/** @param {NS} ns */
export function nodeProgress(ns, data) {
    const css_data = ns.read("./src/GUI/ProgressNode.css")
    
    return (<>
        <style>{css_data}</style>
        <div className="Progress-Node" id={String(data["PID"])}>
            <div className="Node-Header">
                <span>{data["Name"]}</span>
            </div>
            <div className="Node-Description">
                <div className="Node-Info">
                    <span>Running on '{data["Server"]}' (PID-{data["PID"]})</span>
                </div>
                <div className="Node-Action">
                    <span>{data["DATA"]["Action Prompt"]}</span>
                </div>
                <div className="Node-Progress">
                    <progress id={data["PID"] + "-Progress-Bar"} value={0} max={data["DATA"]["Time Required"]}></progress>
                    <span id={data["PID"] + "-Progress-Percentage"}>0%</span>
                </div>
                <div className="Node-Progress-Info">
                    <span id={data["PID"] + "-Progress-Info"}>{data["DATA"]["Time Required"]}s remaining...</span>
                </div>
            </div>
        </div>
    </>)
}
