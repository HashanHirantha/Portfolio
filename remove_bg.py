from rembg import remove
from PIL import Image
import sys

input_path = r'e:\Portfolio\assets\images\profile.jpg'
output_path = r'e:\Portfolio\assets\images\profile_cutout.png'

print("Opening image...")
input_img = Image.open(input_path)

print("Removing background...")
output_img = remove(input_img)

print("Saving cutout...")
output_img.save(output_path)
print("Done! Saved to:", output_path)
