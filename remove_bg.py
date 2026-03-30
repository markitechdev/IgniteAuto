import os
from rembg import remove
from PIL import Image

image_dir = "d:/WEBSITE DESIGN/Car/images"
images = [
    "ferrari_enzo_hero.png",
    "mclaren.png",
    "bugatti.png",
    "porsche.png"
]

for img_name in images:
    path = os.path.join(image_dir, img_name)
    if os.path.exists(path):
        print(f"Processing {img_name}...")
        try:
            with open(path, 'rb') as i:
                input_data = i.read()
            output_data = remove(input_data)
            with open(path, 'wb') as o:
                o.write(output_data)
            print(f"Successfully processed {img_name}")
        except Exception as e:
            print(f"Error processing {img_name}: {e}")
