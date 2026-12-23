
from PIL import Image, ImageDraw, ImageFont
import numpy as np
from pathlib import Path
from tkinter import Tk, filedialog

# ==========================================
# PITARA COLOURFUL ASCII ART GENERATOR
# ==========================================

# SETTINGS
COLS = 160
FONT_SIZE = 12

# Romantic ASCII character density
RAMP = " .:-=+*#%@"

# Pitara background
BACKGROUND = (25, 10, 19)

# Romantic colour palette
PALETTE = [
    (80, 20, 38),      # Deep burgundy
    (143, 38, 61),     # Wine
    (190, 65, 85),     # Rose red
    (214, 90, 112),    # Rose pink
    (240, 166, 166),   # Dusty rose
    (245, 214, 198),   # Blush
    (232, 201, 155),   # Champagne
    (255, 240, 223),   # Warm ivory
]

OUTPUT_NAME = "pitara_ascii_art.png"


# ==========================================
# COLOUR GRADIENT
# ==========================================

def get_color(brightness):

    position = brightness * (len(PALETTE) - 1)

    index = min(int(position), len(PALETTE) - 2)

    blend = position - index

    c1 = PALETTE[index]
    c2 = PALETTE[index + 1]

    return tuple(
        int(c1[i] * (1 - blend) + c2[i] * blend)
        for i in range(3)
    )


# ==========================================
# LOAD FONT
# ==========================================

def load_font():

    windows_font = Path("C:/Windows/Fonts/consola.ttf")

    if windows_font.exists():
        return ImageFont.truetype(str(windows_font), FONT_SIZE)

    return ImageFont.load_default()


# ==========================================
# CONVERT IMAGE TO ASCII
# ==========================================

def convert_image(image_path):

    print("\nProcessing your image...")

    image = Image.open(image_path).convert("RGB")

    original_width, original_height = image.size

    font = load_font()

    # Character dimensions
    char_width = font.getlength("M")
    char_height = FONT_SIZE + 3

    # Calculate rows while preserving proportions
    rows = max(
        1,
        int(
            COLS * original_height / original_width
            * char_width / char_height
        )
    )

    # Resize source image
    small = image.resize(
        (COLS, rows),
        Image.Resampling.LANCZOS
    )

    pixels = np.array(small)

    # Convert to grayscale for ASCII density
    gray = np.dot(
        pixels[..., :3],
        [0.299, 0.587, 0.114]
    )

    # Output dimensions
    output_width = int(COLS * char_width)
    output_height = rows * char_height

    output = Image.new(
        "RGB",
        (output_width, output_height),
        BACKGROUND
    )

    draw = ImageDraw.Draw(output)

    # ======================================
    # DRAW COLOURFUL ASCII
    # ======================================

    for y in range(rows):

        for x in range(COLS):

            brightness = gray[y, x] / 255.0

            # Select ASCII character
            char_index = int(
                brightness * (len(RAMP) - 1)
            )

            char = RAMP[char_index]

            # Get romantic gradient colour
            color = get_color(brightness)

            # Draw character
            draw.text(
                (
                    int(x * char_width),
                    y * char_height
                ),
                char,
                font=font,
                fill=color
            )

    # Save image
    output_path = Path(image_path).parent / OUTPUT_NAME

    output.save(output_path)

    print("\nASCII ART CREATED SUCCESSFULLY!")
    print("Saved at:", output_path)

    # Display result
    output.show()


# ==========================================
# SELECT IMAGE
# ==========================================

def main():

    root = Tk()
    root.withdraw()

    print("================================")
    print("      PITARA ASCII ART")
    print("================================")

    image_path = filedialog.askopenfilename(
        title="Select an image to convert",
        filetypes=[
            ("Image files", "*.png *.jpg *.jpeg *.webp *.bmp"),
            ("All files", "*.*")
        ]
    )

    root.destroy()

    if not image_path:

        print("No image selected.")
        return

    try:

        convert_image(image_path)

    except Exception as error:

        print("Something went wrong:", error)


# ==========================================
# RUN
# ==========================================

if __name__ == "__main__":
    main()
