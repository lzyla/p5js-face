# Pixelated Camera Wall

An interactive p5.js sketch that creates a stunning pixelated wall effect using live webcam feed, inspired by the Zordon wall from Power Rangers. Features multiple color themes, mouse interactions, and animated code overlay.

## Features

### Visual Effects
- **Pixelated Camera Feed**: Live webcam captured at low resolution for blocky aesthetic
- **Dynamic Depth**: Brightness controls pixel size and depth for 3D-like effect
- **Organic Animation**: Subtle noise-based jitter creates living, breathing movement
- **Shadows**: Each pixel has a semi-transparent shadow for depth
- **Horizontal Mirror**: Camera feed is mirrored for natural interaction

### Color Themes (Press 'T' to cycle)
- **Orange** (default): Warm #f95d2d with white/black gradients
- **Blue**: Cool #2d9ff9 cyber aesthetic
- **Purple**: Vibrant #9f2df9 neon look
- **Green**: Fresh #2df95d terminal style
- **Matrix**: Classic green code (#00ff41)

### Mouse Interaction (Press 'M' to cycle)
- **None**: No mouse interaction
- **Attract**: Pixels pull toward cursor
- **Repel**: Pixels push away from cursor

### Code Overlay
- Animated typewriter effect displaying particle system code
- Bottom-up rendering with infinite loop
- Theme-aware color matching
- Adjustable speed (2-50 chars/sec)
- Pause/resume and hide functionality

### Performance Presets
- **Low (Press '1')**: 16px pixels, 30fps, 8 chars/sec
- **Medium (Press '2')**: 8px pixels, 60fps, 14 chars/sec (default)
- **High (Press '3')**: 6px pixels, 60fps, 20 chars/sec
- **Ultra (Press '4')**: 4px pixels, 60fps, 30 chars/sec

### UI Features
- **FPS Counter**: Live performance stats (FPS, grid size, pixel size)
- **Help Overlay**: Full controls reference with current settings
- **Real-time Adjustments**: Tweak parameters on the fly

## Keyboard Controls

| Key | Action |
|-----|--------|
| **SPACE** | Toggle code overlay on/off |
| **C** | Pause/resume code scrolling |
| **M** | Cycle mouse interaction modes |
| **T** | Cycle color themes |
| **Q / W** | Decrease/increase pixel size |
| **A / S** | Decrease/increase code speed |
| **1 / 2 / 3 / 4** | Apply performance preset |
| **F** | Toggle FPS counter |
| **H** | Toggle help overlay |
| **R** | Reset to defaults |

## Technical Details

### Canvas
- Resolution: 968x1080 pixels
- Frame rate: 60fps (adjustable via presets)
- Color mode: RGB 0-255

### Camera Processing
- Low-resolution capture for pixelation effect
- Gamma correction (γ = 0.5) for brightness adjustment
- Per-pixel brightness analysis
- Mirrored horizontal flip

### Animation
- Time-based animation using `deltaTime` for consistency
- Perlin noise for organic movement
- Frame-rate independent code scrolling

### Code Structure
- Modular function organization
- Theme management system
- Performance preset system
- FPS tracking with 60-frame history
- Keyboard input handling

## Getting Started

1. Open `index.html` in a modern web browser
2. Grant camera permissions when prompted
3. Press **H** to view controls
4. Experiment with themes, mouse modes, and presets
5. Adjust pixel size and code speed to your preference

## Browser Requirements

- Modern browser with WebGL support
- Webcam access
- Recommended: Chrome, Firefox, Edge, Safari (latest versions)

## Performance Tips

- Use **Low preset** (Press '1') on slower machines
- Increase pixel size (Press 'Q') for better performance
- Hide code overlay (Press 'SPACE') for slight FPS boost
- Disable FPS counter (Press 'F') if not needed

## Customization

Edit `sketch.js` to customize:
- Canvas size (line 69)
- Color themes (lines 22-28)
- Mouse influence radius (line 37)
- Gamma correction (line 18)
- Code overlay content (lines 271-396)

## Credits

Created with [p5.js](https://p5js.org) - A JavaScript library for creative coding

Inspired by the Zordon wall effect from Power Rangers

## License

Free to use and modify for personal and educational purposes
