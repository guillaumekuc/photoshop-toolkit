#target photoshop

var SETTINGS = {
    totalSteps: 10,     // Divides 0-100 into this many steps (e.g. 10 = 10% increments)
    maxFlow: 100,       // The maximum allowed value
    targetTool: "paintbrushTool"
};

(function main() {
    
    // 1. Check if we are using the correct tool
    var currentTool = getCurrentTool();
    if (currentTool !== SETTINGS.targetTool) {
        return; // Stop if not using the brush
    }

    // 2. Get the current flow
    var toolOptions = getToolOptions();
    var currentFlow = toolOptions.getInteger(s2t("flow"));

    // 3. LOGIC: Step Snap Behavior
    var stepSize = SETTINGS.maxFlow / SETTINGS.totalSteps; // e.g. 10

    // Find which step index is CLOSEST to where we are now
    var closestIndex = Math.round(currentFlow / stepSize);

    // Target the NEXT step up from that closest anchor
    var targetIndex = closestIndex + 1;

    // Calculate new Flow
    var newFlow = targetIndex * stepSize;

    // 4. Clamp to Max Flow
    if (newFlow > SETTINGS.maxFlow) { 
        newFlow = SETTINGS.maxFlow; 
    }

    // 5. Apply the new flow (only if we aren't already maxed out)
    if (currentFlow < SETTINGS.maxFlow) {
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
    // Update the options object with the new value
    optionsObj.putUnitDouble(s2t("flow"), s2t("percentUnit"), newValue);

    // Prepare the reference to the tool
    var ref = new ActionReference();
    ref.putClass(s2t(toolName));

    // Prepare the command
    var desc = new ActionDescriptor();
    desc.putReference(s2t("target"), ref);
    desc.putObject(s2t("to"), s2t("target"), optionsObj);

    // Execute
    executeAction(s2t("set"), desc, DialogModes.NO);
}