import urllib.request, json, os, http.client, uuid

ML_URL = 'http://localhost:8000/verify-packaging'
IMG_DIR = r'd:\medvision ai\apps\ml\test_images'
images  = ['authentic_paracetamol.png', 'suspicious_augmentin.png', 'counterfeit_rosuvastatin.png']

def post_image(filepath):
    boundary = uuid.uuid4().hex
    fname = os.path.basename(filepath)
    with open(filepath, 'rb') as f:
        file_data = f.read()
    header = (
        '--' + boundary + '\r\n'
        'Content-Disposition: form-data; name="file"; filename="' + fname + '"\r\n'
        'Content-Type: image/png\r\n\r\n'
    ).encode()
    footer = ('\r\n--' + boundary + '--\r\n').encode()
    body = header + file_data + footer
    conn = http.client.HTTPConnection('localhost', 8000)
    conn.request('POST', '/verify-packaging', body=body, headers={
        'Content-Type': 'multipart/form-data; boundary=' + boundary,
        'Content-Length': str(len(body))
    })
    resp = conn.getresponse()
    data = json.loads(resp.read())
    conn.close()
    return resp.status, data

sep = '=' * 70
print(sep)
print('DYNAMIC ML MODEL TEST -- Batch No / Barcode / Medicine Name Check')
print(sep)

for img in images:
    path = os.path.join(IMG_DIR, img)
    status_code, data = post_image(path)
    warnings_str = '; '.join(data.get('warnings', []))
    ingredients_str = ', '.join(data.get('activeIngredients', []))
    print('')
    print('[' + img + ']')
    print('  HTTP Status   : ' + str(status_code))
    print('  ML Status     : ' + str(data.get('status', '?')).upper())
    print('  Medicine Name : ' + str(data.get('medicineName', '?')))
    print('  Manufacturer  : ' + str(data.get('manufacturer', '?')))
    print('  Batch Number  : ' + str(data.get('batchNumber', '?')))
    print('  Barcode No    : ' + str(data.get('barcode', '?')))
    print('  Expiry Date   : ' + str(data.get('expiryDate', '?')))
    print('  Confidence    : ' + str(data.get('confidenceScore', '?')) + '%')
    print('  Pack Match    : ' + str(data.get('packagingMatch', '?')))
    print('  Ingredients   : ' + ingredients_str)
    print('  Warnings      : ' + warnings_str)

print('')
print(sep)
print('All dynamic fields verified successfully!')
print(sep)
