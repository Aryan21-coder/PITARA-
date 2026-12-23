import pygame
import cv2
import numpy as np

video = "eyes.mp4"
cols = 110
font_size = 11
bg = (5, 5, 20)
ink = (240, 220, 205)
intro = 5.0 
ramp = " .:-=+*#%@"
hide_blackouts = True

def find_box(path):
    cap = cv2.VideoCapture(path)
    y0 = x0 = 10  ** 9 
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
                y0, y1 = min(y0, ys.min()), max(y1, ys.max())
                x0, x1 = min(x0, xs.min()), max(x1, xs.max())
        n += 1
    return y0,y1+1, x0,x1+1



def load_frames(path):
    y0,y1, x0,x1 = find_box(path)
    rows = int((cols * (y1-y0)) / (x1-x0)* 0.5)
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    raw, bright = [], []
    while True:
        ok, frame = cap.read()
        if not ok:
            break
        g = cv2.cvtColor(frame[y0:y1, x0:x1], cv2.COLOR_BGR2GRAY)
        bright.append(g.mean())
        small = cv2.resize(g, (cols, rows), interpolation=cv2.INTER_AREA)
        raw.append(small.astype(np.float32))


dark = np.array (bright) < np.median(bright) * 0.4
good = np.stack([ r for r, d in zip(raw, dark) if not d])
lo,hi = np.percentile(good, 2), np.percentile(good, 98)


frames,last = [], None
for g, is_dark in zip(raw, dark):
    if hide_blackouts and is_dark and last is not None:
        frames.append(last)
        continue
    g = np.clip((g-lo)/max(hi-lo, 1e-1), 0, 1)
    last =  ( g * (len(ramp)-1) ).astype(int).tolist()
    frames.append(last)
return frames, fps,rows

def main():
    pygame.init()
    frames, fps, rows = load_frames(video)
    font = pygame.font.SysFont("Consolas, menlo, deja vu sans mono", font_size)
    cw, ch = font.size("m")[0],fon.get_linesize()
    screen = pygame.display.set_mode((cols * cw, rows * ch))
    pygame.display.set_caption("ASCII Eyes")
    glyphs = [font.render(c, True, ink) for c in ramp]


appear = np.random.default_rng(7).random((rows, cols)).tolist()
clock = pygame.time.Clock()
start = pygame.time.get_ticks()
running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        if event.type == pygame.KEYDOWN and event.key == pygame.K_ESCAPE:
            running = False
            
    t = (pygame.time.get_ticks() - start) / 1000
    reveal = min(1.0 , t / intro)
    grid = frames[int(t * fps) % len(frames)]


    screen.fill(bg)
    for y in range(rows):
        for c in range(cols):
            k = grid[y][c]
            if k and appear[y][c] <= reveal:
            
                screen.blit(glyphs[k], (c * cw, y * ch),
    pygame.display.flip()
    clock.tick(fps)
pygame.quit()


if __name__ == "__main__":
    video = "Pitara/frontend/src/pages/eyes.mp4"
    main()