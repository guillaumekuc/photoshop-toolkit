#target photoshop 

var SETTINGS = {
    increment: 10,   // How much to increase Opacity per press
    maxOpacity: 100, // The maximum allowed value
    targetTool: "paintbrushTool"
};

(function main() {
    
    // 1. Check if we are using the correct tool
    var currentTool = getCurrentTool();
    if (currentTool !== SETTINGS.targetTool) {
        return; 
    }

    // 2. Get the current opacity
    var toolOptions = getToolOptions();
    // CHANGE: "flow" -> "opacity"
    var currentOpacity = toolOptions.getInteger(s2t("opacity")); 

    // 3. Calculate new opacity (capped at max)
    if (currentOpacity < SETTINGS.maxOpacity) {
        var newOpacity = Math.min(SETTINGS.maxOpacity, currentOpacity + SETTINGS.increment);
        
        // 4. Apply the new opacity
        setBrushOpacity(toolOptions, newOpacity, currentTool);
    }

})();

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
    // CHANGE: "flow" -> "opacity"
    optionsObj.putUnitDouble(s2t("opacity"), s2t("percentUnit"), newValue);

    var ref = new ActionReference();
    ref.putClass(s2t(toolName));

    var desc = new ActionDescriptor();
    desc.putReference(s2t("target"), ref);
    desc.putObject(s2t("to"), s2t("target"), optionsObj);

    executeAction(s2t("set"), desc, DialogModes.NO);
}