#target photoshop 

var SETTINGS = {
    decrement: 10,   // How much to decrease Opacity per press
    minOpacity: 1,   // Minimum value (opacity 0 is invisible)
    targetTool: "paintbrushTool"
};

(function main() {
    
    // 1. Check tool
    var currentTool = getCurrentTool();
    if (currentTool !== SETTINGS.targetTool) {
        return; 
    }

    // 2. Get current opacity
    var toolOptions = getToolOptions();
    var currentOpacity = toolOptions.getInteger(s2t("opacity"));

    // 3. Calculate new opacity (floored at min)
    if (currentOpacity > SETTINGS.minOpacity) {
        var newOpacity = Math.max(SETTINGS.minOpacity, currentOpacity - SETTINGS.decrement);
        
        // 4. Apply
        setBrushOpacity(toolOptions, newOpacity, currentTool);
    }

})();

// --- HELPER FUNCTIONS ---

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

function setBrushOpacity(optionsObj, newValue, toolName) {
    optionsObj.putUnitDouble(s2t("opacity"), s2t("percentUnit"), newValue);

    var ref = new ActionReference();
    ref.putClass(s2t(toolName));

    var desc = new ActionDescriptor();
    desc.putReference(s2t("target"), ref);
    desc.putObject(s2t("to"), s2t("target"), optionsObj);

    executeAction(s2t("set"), desc, DialogModes.NO);
}