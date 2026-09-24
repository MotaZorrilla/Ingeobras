import os
import subprocess
from PIL import Image, ImageOps

plusandex_files = [
    ("20260817_172501.jpg", "plusandex-fachada"),
    ("20260818_113708.jpg", "plusandex-laboratorio"),
    ("20260818_104816.jpg", "plusandex-chiller"),
    ("20260818_104821.jpg", "plusandex-bombeo"),
    ("20260818_093923.jpg", "plusandex-tablero"),
    ("20260818_113910.jpg", "plusandex-calidad"),
    ("20260820_142433.jpg", "plusandex-equipos"),
]

refractarios_files = [
    (r"D:\José Alfredo Boada\Brochure\Fotos\WhatsApp Image 2026-07-30 at 8.48.31 PM.jpeg", "refractarios-vfd-tablero"),
    (r"D:\José Alfredo Boada\Refractarios\Photos\20260917_B5_Cableado_Motores_22.jpg", "refractarios-motores"),
    (r"D:\José Alfredo Boada\Refractarios\Photos\20260203_B2_Pruebas_Megado_15.jpg", "refractarios-megado"),
]

ferrominera_files = [
    (r"D:\José Alfredo Boada\Brochure\Fotos\WhatsApp Image 2026-07-30 at 8.49.38 PM (6).jpeg", "ferrominera-pellas"),
    (r"D:\José Alfredo Boada\Brochure\Fotos\WhatsApp Image 2026-07-30 at 8.49.37 PM.jpeg", "ferrominera-camion"),
]

relansa_files = [
    (r"D:\José Alfredo Boada\Brochure\Fotos\WhatsApp Image 2026-07-30 at 8.47.48 PM (4).jpeg", "relansa-vfd"),
    (r"D:\José Alfredo Boada\Brochure\Fotos\WhatsApp Image 2026-07-30 at 8.48.31 PM (2).jpeg", "relansa-panel"),
]

def optimize_image(src_path, dest_base_path, max_dim=1600):
    try:
        with Image.open(src_path) as img:
            # 1. CRITICAL: transpose according to EXIF
            img = ImageOps.exif_transpose(img)
            img = img.convert('RGB')
            w, h = img.size
            if max(w, h) > max_dim:
                if w >= h:
                    new_w = max_dim
                    new_h = int(h * (max_dim / w))
                else:
                    new_h = max_dim
                    new_w = int(w * (max_dim / h))
                img = img.resize((new_w, new_h), Image.Resampling.LANCZOS)
            
            webp_path = f"{dest_base_path}.webp"
            jpg_path = f"{dest_base_path}.jpg"
            img.save(webp_path, "WEBP", quality=85, method=6)
            img.save(jpg_path, "JPEG", quality=85, optimize=True)
            print(f"Processed: {webp_path} -> size: {img.size}, bytes: {os.path.getsize(webp_path)}")
    except Exception as e:
        print(f"Error processing {src_path}: {e}")

os.makedirs("public/assets/img/projects/plusandex", exist_ok=True)
os.makedirs("public/assets/img/projects/refractarios", exist_ok=True)
os.makedirs("public/assets/img/projects/ferrominera", exist_ok=True)
os.makedirs("public/assets/img/projects/relansa", exist_ok=True)
os.makedirs("temp_img", exist_ok=True)

print("--- 1. Fetching & Optimizing PlusAndex from Homelab ---")
for remote_name, out_name in plusandex_files:
    tmp_path = os.path.join("temp_img", remote_name)
    if not os.path.exists(tmp_path):
        remote_file = f"motazorrilla@192.168.1.117:/DATA/Gallery/INGEOBRAS/PlusAndex/{remote_name}"
        subprocess.run(["scp", remote_file, tmp_path], check=True)
    dest = os.path.join("public/assets/img/projects/plusandex", out_name)
    optimize_image(tmp_path, dest)

print("\n--- 2. Optimizing Refractarios ---")
for src_path, out_name in refractarios_files:
    dest = os.path.join("public/assets/img/projects/refractarios", out_name)
    optimize_image(src_path, dest)

print("\n--- 3. Optimizing Ferrominera ---")
for src_path, out_name in ferrominera_files:
    dest = os.path.join("public/assets/img/projects/ferrominera", out_name)
    optimize_image(src_path, dest)

print("\n--- 4. Optimizing RELANSA ---")
for src_path, out_name in relansa_files:
    dest = os.path.join("public/assets/img/projects/relansa", out_name)
    optimize_image(src_path, dest)

print("\nAll images processed successfully with EXIF transpose!")
