#target photoshop

var SETTINGS = {
    totalSteps: 10,     // Divides 0-100 into this many steps
    minFlow: 1,         // Minimum allowed value (1% so it doesn't turn off)
    targetTool: "paintbrushTool"
};

(function main() {
    
    // 1. Check if we are using the correct tool
    var currentTool = getCurrentTool();
    if (currentTool !== SETTINGS.targetTool) {
        return; 
    }

    // 2. Get the current flow
    var toolOptions = getToolOptions();
    var currentFlow = toolOptions.getInteger(s2t("flow"));

    // 3. LOGIC: Step Snap Behavior (Decrease)
    var stepSize = 100 / SETTINGS.totalSteps; // e.g. 10

    // Find which step index is CLOSEST to where we are now
    var closestIndex = Math.round(currentFlow / stepSize);

    // Target the PREVIOUS step down from that closest anchor
    var targetIndex = closestIndex - 1;

    // Calculate new Flow
    var newFlow = targetIndex * stepSize;

    // 4. Clamp to Min Flow (1%)
    // If the calculation hits 0 or negative, it forces it to 1
    if (newFlow < SETTINGS.minFlow) { 
        newFlow = SETTINGS.minFlow; 
    }

    // 5. Apply the new flow (only if we are currently above the minimum)
    if (currentFlow > SETTINGS.minFlow) {
        setBrushFlow(toolOptions, newFlow, currentTool);
    }

})();

// --- Helper Functions ---

function s2t(s) { return stringIDToTypeID(s); }
function c2t(c) { return charIDToTypeID(c); }

function getCurrentTool() {
    var ref = new ActionReference();
    ref.putEnumerated(c2t("capp"), c2t("Ordn"), c2t("Trgt"));
    var appDesc = executeActionGet(ref);
    return typeIDToStringID(appDesc.getEnumerationType(s2t("tool")));
}

function getToolOptions() {
    var ref = new ActionReference();
    ref.putEnumerated(c2t("capp"), c2t("Ordn"), c2t("Trgt"));
    var appDesc = executeActionGet(ref);
    return appDesc.getObjectValue(s2t("currentToolOptions"));
}

function setBrushFlow(optionsObj, newValue, toolName) {
    optionsObj.putUnitDouble(s2t("flow"), s2t("percentUnit"), newValue);
    var ref = new ActionReference();
    ref.putClass(s2t(toolName));
    var desc = new ActionDescriptor();
    desc.putReference(s2t("target"), ref);
    desc.putObject(s2t("to"), s2t("target"), optionsObj);
    executeAction(s2t("set"), desc, DialogModes.NO);
}