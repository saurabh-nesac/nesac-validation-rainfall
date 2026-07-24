import cv2
from pathlib import Path

BASE = Path(__file__).parent

img = cv2.imread(str(BASE / "DAY5.png"))

if img is None:
    raise RuntimeError("Failed to load image.")

h, w = img.shape[:2]

crop_w = 978
crop_h = 792

# Center crop
x = (w - crop_w) // 2
y = (h - crop_h) // 2

# Fine adjustment
# x -= 12    # move crop left
y -= -15    # move crop up

cropped = img[y:y + crop_h, x:x + crop_w]

cv2.imwrite(str(BASE / "DAY5_cropped.png"), cropped)

print(f"Crop origin: ({x}, {y})")    