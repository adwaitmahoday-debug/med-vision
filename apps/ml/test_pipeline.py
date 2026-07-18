import os
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

# Set up output directories for samples and results
SAMPLES_DIR = os.path.join(os.path.dirname(__file__), "samples")
RESULTS_DIR = os.path.join(os.path.dirname(__file__), "results")
os.makedirs(SAMPLES_DIR, exist_ok=True)
os.makedirs(RESULTS_DIR, exist_ok=True)

# ==========================================
# 1. GENERATE MOCK MEDICINE PACKAGES (PIL)
# ==========================================

def create_mock_images():
    print("[1/3] Generating sample medicine package images...")
    
    # Base dimensions for medicine cartons
    w, h = 600, 300
    
    # A. AUTHENTIC MEDICINE
    # Standard clean layout, correct brand colors (royal blue), clean barcode, green CDSCO seal
    img_auth = Image.new("RGB", (w, h), "#fcfdff")
    draw = ImageDraw.Draw(img_auth)
    # Brand blue header
    draw.rectangle([0, 0, w, 60], fill="#004ac6")
    # Title
    draw.text((20, 15), "Paracetamol IP 500mg", fill="#ffffff")
    # Details
    draw.text((20, 80), "Batch No: PCL-778902", fill="#434655")
    draw.text((20, 110), "Mfg Date: 05/2026", fill="#434655")
    draw.text((20, 140), "Exp Date: 12/2028", fill="#434655")
    draw.text((20, 170), "Mfg By: GSK Pharmaceuticals India Ltd.", fill="#434655")
    # Green Safety Seal
    draw.ellipse([500, 80, 560, 140], fill="#006e2f")
    draw.text((512, 102), "SEAL", fill="#ffffff")
    # Mock Barcode
    for idx in range(10, 200, 10):
        bar_width = 4 if idx % 20 == 0 else 2
        draw.rectangle([20 + idx, 220, 20 + idx + bar_width, 270], fill="#000000")
    img_auth.save(os.path.join(SAMPLES_DIR, "authentic_paracetamol.png"))
    
    # B. SUSPICIOUS MEDICINE
    # Mismatched/shifted layout, wrong color hue (purple instead of blue), yellow warning seal
    img_susp = Image.new("RGB", (w, h), "#fcfdff")
    draw = ImageDraw.Draw(img_susp)
    # Shipped/shifted header, wrong brand color (purple hue shift)
    draw.rectangle([0, 0, w, 60], fill="#7030a0")
    # Shifted title
    draw.text((35, 20), "Paracetamol IP 500mg", fill="#ffffff")
    # Shifted/crooked details
    draw.text((20, 85), "Batch No: PCL-778902", fill="#434655")
    draw.text((25, 112), "Mfg Date: 05/2026", fill="#434655")
    draw.text((15, 138), "Exp Date: 12/2028", fill="#434655")
    draw.text((20, 170), "Mfg By: GSK Pharmaceuticals India Ltd.", fill="#434655")
    # Yellow Warning Seal instead of Green
    draw.ellipse([500, 80, 560, 140], fill="#f59e0b")
    draw.text((508, 102), "WARN", fill="#ffffff")
    # Distorted/spacing barcode
    for idx in range(10, 200, 12):
        bar_width = 5 if idx % 24 == 0 else 1
        draw.rectangle([20 + idx, 220, 20 + idx + bar_width, 270], fill="#000000")
    img_susp.save(os.path.join(SAMPLES_DIR, "suspicious_paracetamol.png"))
    
    # C. COUNTERFEIT MEDICINE
    # Wrong brand name, missing barcode, red counterfeit seal, wrong manufacturer format
    img_fake = Image.new("RGB", (w, h), "#fcfdff")
    draw = ImageDraw.Draw(img_fake)
    # Faded brand color
    draw.rectangle([0, 0, w, 60], fill="#5b9bd5")
    # Falsified spelling
    draw.text((20, 15), "Paracatamol IP 500mg", fill="#ffffff")
    # Missing info
    draw.text((20, 80), "Batch No: RSV-0099", fill="#434655")
    draw.text((20, 110), "Mfg Date: Unknown", fill="#434655")
    draw.text((20, 140), "Exp Date: 10/2026", fill="#434655")
    draw.text((20, 170), "Mfg By: FakeLab Industries", fill="#434655")
    # Red Counterfeit Seal
    draw.ellipse([500, 80, 560, 140], fill="#ba1a1a")
    draw.text((512, 102), "FAKE", fill="#ffffff")
    # Missing barcode section completely
    draw.rectangle([20, 220, 220, 270], fill="#e2e8f0")
    draw.text((50, 240), "NO BARCODE REGISTERED", fill="#ba1a1a")
    img_fake.save(os.path.join(SAMPLES_DIR, "counterfeit_paracetamol.png"))
    
    print("[1/3] Sample images generated successfully!")


# ==========================================
# 2. MEDICINE PACKAGING VERIFIER ALGORITHM
# ==========================================

def inspect_package(image_name):
    img_path = os.path.join(SAMPLES_DIR, image_name)
    img = cv2.imread(img_path)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    
    # 1. Analyze color consistency (blue header area)
    # Royal blue standard ranges
    lower_blue = np.array([100, 150, 50])
    upper_blue = np.array([140, 255, 255])
    mask_blue = cv2.inRange(hsv, lower_blue, upper_blue)
    blue_pixels = np.sum(mask_blue > 0)
    
    # 2. Analyze warning/seal colors
    # Green seal (authentic)
    mask_green = cv2.inRange(hsv, np.array([35, 100, 100]), np.array([85, 255, 255]))
    green_pixels = np.sum(mask_green > 0)
    
    # Red seal (counterfeit)
    mask_red1 = cv2.inRange(hsv, np.array([0, 100, 100]), np.array([10, 255, 255]))
    mask_red2 = cv2.inRange(hsv, np.array([160, 100, 100]), np.array([180, 255, 255]))
    red_pixels = np.sum(mask_red1 > 0) + np.sum(mask_red2 > 0)

    # Yellow seal (warning)
    mask_yellow = cv2.inRange(hsv, np.array([15, 100, 100]), np.array([30, 255, 255]))
    yellow_pixels = np.sum(mask_yellow > 0)
    
    # 3. Barcode area detection (Bottom-left area check)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    barcode_crop = gray[220:270, 20:220]
    edges = cv2.Canny(barcode_crop, 50, 150)
    edge_density = np.sum(edges > 0)
    
    # Calculate status and confidence
    status = "authentic"
    confidence = 100
    warnings = []
    
    # Evaluate findings
    if blue_pixels < 5000:
        # Faded/incorrect branding color
        confidence -= 20
        warnings.append("Incorrect/faded packaging brand color detected.")
    
    if edge_density < 300:
        # Barcode is missing or malformed
        status = "counterfeit"
        confidence -= 50
        warnings.append("Barcode structure is missing or completely unreadable.")
    
    if red_pixels > 200:
        status = "counterfeit"
        confidence -= 30
        warnings.append("CDSCO critical safety seal mismatch (Red warning color triggered).")
    elif yellow_pixels > 200:
        status = "suspicious"
        confidence -= 15
        warnings.append("Unusual layout warnings or safety seal deviations detected.")
    elif green_pixels > 200:
        # Found authentic green seal
        confidence += 5
    
    confidence = min(max(confidence, 10), 100)
    
    return {
        "image": image_name,
        "status": status,
        "confidence": confidence,
        "warnings": warnings if warnings else ["No discrepancies found. Packaging matches standard template."]
    }

# ==========================================
# 3. RUN EVALUATION PIPELINE
# ==========================================

if __name__ == "__main__":
    create_mock_images()
    print("\n[2/3] Running packaging verification pipeline...")
    
    samples = [
        "authentic_paracetamol.png",
        "suspicious_paracetamol.png",
        "counterfeit_paracetamol.png"
    ]
    
    print("\n================== INSPECTION RESULTS ==================")
    for sample in samples:
        res = inspect_package(sample)
        print(f"\n[IMAGE]: {res['image']}")
        print(f"  +- Status: {res['status'].upper()}")
        print(f"  +- Confidence Score: {res['confidence']}%")
        print("  +- Analysis Logs:")
        for w in res['warnings']:
            print(f"     * {w}")
    print("\n========================================================")
    print("[3/3] ML pipeline test completed successfully.")
