
import pygame
import cv2
import numpy as np
from pathlib import Path

# ==========================================
# SETTINGS
# ==========================================

video = str(Path(__file__).with_name("eyes.mp4"))

cols = 110
font_size = 11

bg = (5, 5, 20)
ink = (240, 220, 205)

intro = 5.0
ramp = " .:-=+*#%@"

hide_blackouts = True


# ==========================================
# FIND VIDEO CONTENT AREA
# ==========================================

def find_box(path):
    cap = cv2.VideoCapture(path)

    if not cap.isOpened():
        raise FileNotFoundError(f"Cannot open video: {path}")

    y0 = x0 = 10 ** 9
    y1 = x1 = 0
    n = 0

    while True:
        ok, frame = cap.read()

        if not ok:
            break

        if n % 20 == 0:
            gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
            ys, xs = np.where(gray > 12)

            if len(ys):
                y0 = min(y0, ys.min())
                y1 = max(y1, ys.max())
                x0 = min(x0, xs.min())
                x1 = max(x1, xs.max())

        n += 1

    cap.release()

    if y1 <= y0 or x1 <= x0:
        raise ValueError("Could not detect visible content in video.")

    return y0, y1 + 1, x0, x1 + 1


# ==========================================
# LOAD AND CONVERT VIDEO INTO ASCII FRAMES
# ==========================================

def load_frames(path):

    y0, y1, x0, x1 = find_box(path)

    rows = max(1, int((cols * (y1 - y0)) / (x1 - x0) * 0.5))

    cap = cv2.VideoCapture(path)

    fps = cap.get(cv2.CAP_PROP_FPS) or 30

    raw = []
    bright = []

    while True:
        ok, frame = cap.read()

        if not ok:
            break

        g = cv2.cvtColor(
            frame[y0:y1, x0:x1],
            cv2.COLOR_BGR2GRAY
        )

        bright.append(g.mean())

        small = cv2.resize(
            g,
            (cols, rows),
            interpolation=cv2.INTER_AREA
        )

        raw.append(small.astype(np.float32))

    cap.release()

    if not raw:
        raise ValueError("No frames found in video.")

    # Detect dark / blackout frames
    dark = np.array(bright) < np.median(bright) * 0.4

    good_frames = [
        r for r, d in zip(raw, dark) if not d
    ]

    if not good_frames:
        good_frames = raw

    good = np.stack(good_frames)

    lo, hi = np.percentile(good, 2), np.percentile(good, 98)

    frames = []
    last = None

    for g, is_dark in zip(raw, dark):

        if hide_blackouts and is_dark and last is not None:
            frames.append(last)
            continue

        g = np.clip(
            (g - lo) / max(hi - lo, 1e-1),
            0,
            1
        )

        last = (
            g * (len(ramp) - 1)
        ).astype(int).tolist()

        frames.append(last)

    return frames, fps, rows


# ==========================================
# MAIN ASCII ANIMATION
# ==========================================

def main():

    pygame.init()

    frames, fps, rows = load_frames(video)

    font = pygame.font.SysFont(
        "Consolas, menlo, dejavu sans mono",
        font_size
    )

    cw = font.size("m")[0]
    ch = font.get_linesize()

    screen = pygame.display.set_mode(
        (cols * cw, rows * ch)
    )

    pygame.display.set_caption("ASCII Eyes")

    glyphs = [
        font.render(c, True, ink)
        for c in ramp
    ]

    # Random gradual reveal pattern
    appear = np.random.default_rng(7).random(
        (rows, cols)
    ).tolist()

    clock = pygame.time.Clock()

    start = pygame.time.get_ticks()

    running = True

    while running:

        for event in pygame.event.get():

            if event.type == pygame.QUIT:
                running = False

            if event.type == pygame.KEYDOWN:
                if event.key == pygame.K_ESCAPE:
                    running = False

        t = (pygame.time.get_ticks() - start) / 1000

        reveal = min(1.0, t / intro)

        frame_index = int(t * fps) % len(frames)

        grid = frames[frame_index]

        screen.fill(bg)

        for y in range(rows):

            for c in range(cols):

                k = grid[y][c]

                if k and appear[y][c] <= reveal:

                    screen.blit(
                        glyphs[k],
                        (c * cw, y * ch)
                    )

        pygame.display.flip()

        clock.tick(max(1, int(fps)))

    pygame.quit()


# ==========================================
# RUN SCRIPT
# ==========================================

if __name__ == "__main__":
    main()
