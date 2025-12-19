## About

- Collection of scripts and utilities I use in my digital painting workflow. 
- Meant to grow over time
- AutoHotKey script optimized for external numpad positionned on the left of the keyboard.

## Content

- CustomScripts/
- CustomActions/
- Photoshop.ahk 

## Download

# Installation

## Install Presets

### Simple installation method
- Copy the CustomScripts folder into the Photoshop Scripts directory.
	- MacOS:
		`Applications/Adobe Photoshop <Version>/Presets/Scripts/`
	- Windows:
		`C:\Program Files\Adobe\Adobe Photoshop <Version>\Presets\Scripts\`
- Copy the CustomActions folder into the Photoshop Actions directory.
	- MacOS:
	 	`Applications/Adobe Photoshop <Version>/Presets/Actions/`
	- Windows:
		`C:\Program Files\Adobe\Adobe Photoshop <Version>\Presets\Actions\`

### Advanced installation method
- Alternatively, you can keep your photoshop-toolkit folder and its content located outside photoshop and point to it using symbolic Links.
- Advantages: when updates are available, you can fetch them using git pull, without having to copy the subfolders manually again to the Photoshop directory since it is already pointing here.

#### Manual set-up of Symlinks (no dependencies, but no GUI: command-line, best for single use):

- **Windows (Command Prompt as Administrator):**
	- Open Command Prompt as Administrator.
	- Navigate to the Photoshop Scripts directory:
	   `cd "C:\Program Files\Adobe\Adobe Photoshop <Version>\Presets\Scripts\"`
	- Create a symbolic link within the Scripts folder:
	   `mklink /D CustomScripts "C:\Users\User\photoshop-toolkit\CustomScripts"`
	- Navigate to the Photoshop Actions directory:
	   `cd "C:\Program Files\Adobe\Adobe Photoshop <Version>\Presets\Actions\"`
	- Create a symbolic link within the Actions folder:
	   `mklink /D CustomActions "C:\Users\User\photoshop-toolkit\CustomActions"`
	   Note: Replace the paths with your actual photoshop-toolkit location and Photoshop version.
- **macOS/Linux (Terminal):**
	- Open Terminal
	- Scripts
		- Navigate to the Photoshop Scripts directory:
	   		`cd "/Applications/Adobe Photoshop <Version>/Presets/Scripts/"`
		- Create a symbolic link within the Scripts folder:
	   		`ln -s "/path/to/photoshop-toolkit/CustomScripts" CustomScripts`
	- Actions
		- Navigate to the Photoshop Actions directory:
	   		`cd "/Applications/Adobe Photoshop <Version>/Presets/Actions/"`
		- Create a symbolic link within the Actions folder:
	   		`ln -s "/path/to/photoshop-toolkit/CustomActions" CustomActions`
   Note: Replace the paths with your actual photoshop-toolkit location and Photoshop version.

#### Using Link Shell Extension (LSH) (Clean GUI, fast, best for frequent use of Symlinks):

- Download and install Link Shell Extension from: https://schinagl.priv.at/nt/hardlinkshellext/linkshellextension.html
- Navigate to your photoshop-toolkit folder in Windows Explorer
- Right-click on the `CustomScripts` folder
- Select "Pick Link Source" from the context menu
- Navigate to the Photoshop Scripts directory:
   `C:\Program Files\Adobe\Adobe Photoshop <Version>\Presets\Scripts\`
- Right-click in the Scripts folder and select "Drop As..." → "Symbolic Link"
- Repeat steps previous steps for the `CustomActions` folder, navigating to the Actions directory instead:
   `C:\Program Files\Adobe\Adobe Photoshop <Version>\Presets\Actions\`
- The symbolic links will appear with a small curved arrow overlay icon, indicating they are links

## Init Presets

- Open Photoshop and open the Actions Panel. 
- Click the hamburger icon in the top-right corner
- You should find `[photoshop-toolkit] Color & Paint Controls` in the listing: double-click it.
- A new set of actions is now available in photoshop. These actions call the scripts directly. They are mapped to functions keys + shift as a modifier.

## AutoHotKey Script

### Installation

1. Download and install AutoHotkey v2.0 from: https://www.autohotkey.com/
2. Double-click `Photoshop.ahk` to run the script, or:
   - Right-click the file and select "Compile Script" to create a standalone `.exe` file
   - Place the compiled `.exe` in your Startup folder to run automatically on Windows startup:
     - Press `Win + R`, type `shell:startup`, and press Enter
     - Copy the `.exe` file to this folder

### Usage

- The script activates only when Photoshop is the active window
- Press `F1` to suspend/resume the script (when you need to type in Photoshop)
- Uses a left-hand focused layout with the first 4 keys of each letter row (QWER, ASDF, ZXCV), similar to gaming keyboard setups.
- The script is meant to be used with an external numpad positioned on the left of the keyboard
- NumpadDot acts as a modifier key.

### Key Mappings

**Numpad (Color Management):**
- `Numpad 3/2`: Hue Up/Down
- `Numpad 6/5`: Chroma (Saturation) Up/Down
- `Numpad 9/8`: Lightness Up/Down
- `Numpad 7/4`: Flow Up/Down
- `NumpadDot + Numpad 7/4`: Opacity Up/Down

**Left Keyboard Layout:**

- `Q`: Lasso tool
- `W`: Clipping Mask
- `E`: Eraser (default)
- `R`: Rotate View (default)
- `A/S`: Decrease/Increase Brush Size
- `D`: Layer Up | `Shift+D`: New Layer
- `F`: Flip Canvas
- `Z`: Undo | `Shift+Z`: Redo
- `X`: Lasso (tap = stay, hold = temporary)
- `C`: Layer Down | `Shift+C`: Merge Down
- `V`: Move tool (tap = stay, hold = temporary)
- `` ` ``: Alpha Lock

# Color & Paint Controls Scripts

Color space: Lab for trustworthy (perceptually acurate) Lightness value.

- L-add & L-sub
	+ Increase/Decrease Lightness value by a set amount. 
	+ Step size: 1/12 of total range
- C-add & C-sub
	+ Increase/Decrease Chroma (Saturation) value by a set amount.
	+ Step size: 1/12 of total range
- H-add & H-sub
	+ Shift Hue clockwise or counter-clockwise by a set amount
	+ Step size: 1/24 of total (15°)
