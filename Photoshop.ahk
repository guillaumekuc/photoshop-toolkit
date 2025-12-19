#Requires AutoHotkey v2.0
#SingleInstance Force
SendMode("Input")
SetWorkingDir(A_ScriptDir)

; Forces NumLock ON so NumpadDot doesn't become NumpadDel
SetNumLockState("AlwaysOn")

; Toggle script
#SuspendExempt
F1::Suspend
#SuspendExempt False

#HotIf WinActive("ahk_exe Photoshop.exe")

; --- KEY FIX ---
; This line prevents NumpadDot from typing a "." when you release it.
; It effectively turns the key into a pure modifier like Ctrl or Shift.
NumpadDot::return

; Spring-loaded tap vs hold helper
TapHoldTool(heldKey, toolSend, returnSend := "b", threshold := 0.18) {
    Send(toolSend)
    if KeyWait(heldKey, "T" threshold)
        return
    KeyWait(heldKey)
    Send(returnSend)
}

; Extra
`::Send("/")             ; Alpha Lock

; Row 1
q::Send("l")             ; Lasso
w::Send("^!g")           ; Clipping Mask

e::TapHoldTool("e", "e") ; Eraser (default) (tap = stay, hold = temp)

r::Send("r")             ; Rotate View

; Row 2

a::Send("[")             ; Decrease Brush Size
s::Send("]")             ; Increase Brush Size

d::Send("!]")            ; Layer Up
+d::Send("^!+n")         ; New Layer

f::Send("{F2}")          ; Flip Canvas

; Row 3

z::Send("^z")            ; Undo
+z::Send("^!z")          ; Redo

x::TapHoldTool("x", "l") ; Lasso (tap = stay, hold = temp)

c::Send("![")            ; Layer Down
+c::Send("^e")           ; Merge Down

v::TapHoldTool("v", "v") ; Move (default)(tap = stay, hold = temp)

; Numpad

Numpad3::Send("+{F7}")            ; Hue Up
Numpad2::Send("+{F6}")            ; Hue Down

Numpad6::Send("+{F5}")            ; Chroma Up 
Numpad5::Send("+{F4}")            ; Chroma Down

Numpad9::Send("+{F3}")            ; Lightness Up
Numpad8::Send("+{F2}")            ; Lightness Down

Numpad7::Send("+{F9}")            ; Flow Up
Numpad4::Send("+{F8}")            ; Flow Down
      
NumpadDot & Numpad7::Send("+{F11}")         ; Opacity Up
NumpadDot & Numpad4::Send("+{F10}")         ; Opacity Down

#HotIf