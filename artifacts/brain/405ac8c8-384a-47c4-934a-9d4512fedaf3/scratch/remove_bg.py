from PIL import Image
import sys

def remove_black_background(input_path, output_path, threshold=20):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    newData = []
    for item in datas:
        # Check if pixel is dark (below threshold for R, G, and B)
        if item[0] < threshold and item[1] < threshold and item[2] < threshold:
            # Make it transparent
            newData.append((0, 0, 0, 0))
        else:
            newData.append(item)

    img.putdata(newData)
    img.save(output_path, "PNG")
    print(f"Successfully processed {input_path} -> {output_path}")

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python remove_bg.py input_file output_file [threshold]")
    else:
        thresh = int(sys.argv[3]) if len(sys.argv) > 3 else 20
        remove_black_background(sys.argv[1], sys.argv[2], thresh)
