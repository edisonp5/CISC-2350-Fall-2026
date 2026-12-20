let report = "";
function generateReport() {
    let data = {
        title: "Check mower blades",
        tip: "Inspect mower blades before the mowing season.",
        reason: "Sharp blades make cleaner cuts."
    };
    let json = JSON.stringify(data, null, 2);
    document.getElementById("json").textContent = json;
    let result = JSON.parse(json);
    report = result.title + "\n\nTip: " + result.tip + "\n\nReason: " + result.reason;
    document.getElementById("report").textContent = report;
}
function saveReport() {
    if (report == "") {
        alert("Generate a report first.");
        return;
    }
    let file = new Blob([report], {type: "text/plain"});
    let link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "maintenance-report.txt";
    link.click();
    URL.revokeObjectURL(link.href);
}
