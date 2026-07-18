import urllib.request
import urllib.parse
import json
import mimetypes
import os

# Base URLs
FRONTEND_URL = "http://localhost:3000"
ML_URL = "http://localhost:8000"

print("================== MEDLENS & SAHIDAWA SMOKE TEST ==================")

# 1. Helper to test simple GET requests
def test_get_route(url, name):
    try:
        response = urllib.request.urlopen(url)
        code = response.getcode()
        if code == 200:
            print(f"[SUCCESS] {name} is live (Status Code: {code})")
            return True
        else:
            print(f"[FAILED] {name} returned status code: {code}")
            return False
    except Exception as e:
        print(f"[FAILED] {name} is offline or unreachable: {str(e)}")
        return False

# 2. Test Frontend Routes
print("\n--- Testing Next.js Frontend Routes ---")
test_get_route(f"{FRONTEND_URL}/en", "Landing Page")
test_get_route(f"{FRONTEND_URL}/en/dashboard", "Clinical Dashboard")
test_get_route(f"{FRONTEND_URL}/en/scanner", "Scanner Page")
test_get_route(f"{FRONTEND_URL}/en/assistant", "Assistant Page")

# 3. Test Backend ML service
print("\n--- Testing FastAPI ML Microservice ---")
test_get_route(f"{ML_URL}/", "FastAPI Root")
test_get_route(f"{ML_URL}/health", "FastAPI Health Endpoint")

# 4. Helper to perform multipart/form-data upload using urllib
def upload_file_urllib(url, file_path):
    filename = os.path.basename(file_path)
    with open(file_path, "rb") as f:
        file_bytes = f.read()

    boundary = "----WebKitFormBoundary7MA4YWxkTrZu0gW"
    
    # Construct multipart request payload bytes
    body = []
    body.append(f"--{boundary}".encode('utf-8'))
    body.append(f'Content-Disposition: form-data; name="file"; filename="{filename}"'.encode('utf-8'))
    body.append(f'Content-Type: image/png'.encode('utf-8'))
    body.append(b'')
    body.append(file_bytes)
    body.append(f"--{boundary}--".encode('utf-8'))
    body.append(b'')
    
    payload = b'\r\n'.join(body)
    
    req = urllib.request.Request(url, data=payload)
    req.add_header('Content-Type', f'multipart/form-data; boundary={boundary}')
    
    try:
        with urllib.request.urlopen(req) as res:
            result = json.loads(res.read().decode('utf-8'))
            print(f"[SUCCESS] ML Upload test for {filename}:")
            print(f"  +- Predicted Status: {result.get('status').upper()}")
            print(f"  +- Medicine Name:    {result.get('medicineName')}")
            print(f"  +- Barcode No:       {result.get('barcode')}")
            print(f"  +- Confidence Score: {result.get('confidenceScore')}%")
            print(f"  +- Warnings:         {', '.join(result.get('warnings'))}")
            return True
    except Exception as e:
        print(f"[FAILED] Upload test for {filename} failed: {str(e)}")
        return False

# 5. Test ML Model on generated sample images
print("\n--- Testing ML Packaging Verification Upload Endpoint ---")
img_dir = os.path.join(os.path.dirname(__file__), "test_images")
images = ["authentic_paracetamol.png", "suspicious_augmentin.png", "counterfeit_rosuvastatin.png"]

for img in images:
    path = os.path.join(img_dir, img)
    if os.path.exists(path):
        upload_file_urllib(f"{ML_URL}/verify-packaging", path)
    else:
        print(f"[WARNING] Sample {img} not found. Running test generation...")

print("\n====================================================================")
print("Smoke test checks completed.")
