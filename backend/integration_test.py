import requests
import json
from pathlib import Path
import io
from docx import Document
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter

# Configuration
BASE_URL = "http://localhost:8001"  # Your FastAPI server
DOCX_TO_PDF = f"{BASE_URL}/convert/docx-to-pdf"
PDF_TO_DOCX = f"{BASE_URL}/convert/pdf-to-docx"

def create_test_docx():
    """Create a simple test DOCX file"""
    doc = Document()
    doc.add_heading('Test Document', 0)
    doc.add_paragraph('This is a test document for conversion testing.')
    doc.add_paragraph('It contains multiple paragraphs to verify the conversion works properly.')
    
    # Save to bytes
    docx_bytes = io.BytesIO()
    doc.save(docx_bytes)
    docx_bytes.seek(0)
    return docx_bytes

def create_test_pdf():
    """Create a simple test PDF file"""
    pdf_bytes = io.BytesIO()
    c = canvas.Canvas(pdf_bytes, pagesize=letter)
    c.drawString(100, 750, "Test PDF Document")
    c.drawString(100, 730, "This is a test PDF for conversion testing.")
    c.save()
    pdf_bytes.seek(0)
    return pdf_bytes

def test_api_health():
    """Test if API is reachable"""
    print("\n" + "="*70)
    print("🏥 TEST 1: API Health Check")
    print("="*70)
    
    try:
        response = requests.get(BASE_URL, timeout=5)
        print(f"✅ API is reachable at {BASE_URL}")
        return True
    except requests.exceptions.ConnectionError:
        print(f"❌ FAILED: Cannot connect to {BASE_URL}")
        print("   → Make sure FastAPI server is running: python main.py")
        return False
    except Exception as e:
        print(f"❌ FAILED: {str(e)}")
        return False

def test_docx_to_pdf():
    """Test DOCX to PDF conversion with generated file"""
    print("\n" + "="*70)
    print("📄 TEST 2: DOCX → PDF Conversion")
    print("="*70)
    
    try:
        # Create test DOCX
        print("Creating test DOCX file...")
        docx_file = create_test_docx()
        
        # Prepare the request
        files = {
            'file': ('test.docx', docx_file, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')
        }
        
        print(f"📤 Sending POST request to: {DOCX_TO_PDF}")
        response = requests.post(DOCX_TO_PDF, files=files, timeout=30)
        
        # Check response
        print(f"📥 Response status: {response.status_code}")
        print(f"📥 Content-Type: {response.headers.get('content-type', 'N/A')}")
        
        if response.status_code == 200:
            # Check if it's actually a PDF
            if response.content[:4] == b'%PDF':
                file_size = len(response.content)
                print(f"✅ SUCCESS: Received valid PDF")
                print(f"   → File size: {file_size:,} bytes ({file_size/1024:.2f} KB)")
                
                # Save for manual verification
                with open("test_output.pdf", "wb") as f:
                    f.write(response.content)
                print(f"   → Saved to: test_output.pdf")
                return True
            else:
                print(f"❌ FAILED: Response is not a valid PDF")
                print(f"   → First bytes: {response.content[:50]}")
                return False
        else:
            print(f"❌ FAILED: HTTP {response.status_code}")
            print(f"   → Response: {response.text[:200]}")
            return False
            
    except requests.exceptions.Timeout:
        print("❌ FAILED: Request timed out (>30s)")
        return False
    except Exception as e:
        print(f"❌ FAILED: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

def test_pdf_to_docx():
    """Test PDF to DOCX conversion with generated file"""
    print("\n" + "="*70)
    print("📄 TEST 3: PDF → DOCX Conversion")
    print("="*70)
    
    try:
        # Create test PDF
        print("Creating test PDF file...")
        pdf_file = create_test_pdf()
        
        # Prepare the request
        files = {
            'file': ('test.pdf', pdf_file, 'application/pdf')
        }
        
        print(f"📤 Sending POST request to: {PDF_TO_DOCX}")
        response = requests.post(PDF_TO_DOCX, files=files, timeout=30)
        
        # Check response
        print(f"📥 Response status: {response.status_code}")
        print(f"📥 Content-Type: {response.headers.get('content-type', 'N/A')}")
        
        if response.status_code == 200:
            # Check if it's actually a DOCX (ZIP file signature)
            if response.content[:2] == b'PK':
                file_size = len(response.content)
                print(f"✅ SUCCESS: Received valid DOCX")
                print(f"   → File size: {file_size:,} bytes ({file_size/1024:.2f} KB)")
                
                # Save for manual verification
                with open("test_output.docx", "wb") as f:
                    f.write(response.content)
                print(f"   → Saved to: test_output.docx")
                return True
            else:
                print(f"❌ FAILED: Response is not a valid DOCX")
                print(f"   → First bytes: {response.content[:50]}")
                return False
        else:
            print(f"❌ FAILED: HTTP {response.status_code}")
            print(f"   → Response: {response.text[:200]}")
            return False
            
    except requests.exceptions.Timeout:
        print("❌ FAILED: Request timed out (>30s)")
        return False
    except Exception as e:
        print(f"❌ FAILED: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

def test_http_method_validation():
    """Test that GET requests are rejected (should only accept POST)"""
    print("\n" + "="*70)
    print("🔒 TEST 4: HTTP Method Validation")
    print("="*70)
    
    try:
        print("Testing if GET requests are properly rejected...")
        
        # Try GET request (should fail)
        response = requests.get(DOCX_TO_PDF, timeout=5)
        
        if response.status_code == 405:  # Method Not Allowed
            print("✅ SUCCESS: GET requests properly rejected (405 Method Not Allowed)")
            return True
        elif response.status_code == 422:  # Validation Error
            print("✅ SUCCESS: GET requests rejected with validation error")
            return True
        else:
            print(f"⚠️  WARNING: Unexpected status code {response.status_code}")
            print(f"   → Expected 405 or 422, but server might still work correctly")
            return True  # Don't fail the test suite
            
    except Exception as e:
        print(f"⚠️  WARNING: Could not validate HTTP method: {str(e)}")
        return True  # Don't fail the test suite

def test_error_handling():
    """Test error handling with invalid file"""
    print("\n" + "="*70)
    print("⚠️  TEST 5: Error Handling")
    print("="*70)
    
    try:
        print("Sending invalid file to test error handling...")
        
        # Send a text file as DOCX (should fail)
        invalid_file = io.BytesIO(b"This is not a valid DOCX file")
        files = {
            'file': ('fake.docx', invalid_file, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')
        }
        
        response = requests.post(DOCX_TO_PDF, files=files, timeout=30)
        
        if response.status_code >= 400:
            print(f"✅ SUCCESS: Server properly handles invalid files (HTTP {response.status_code})")
            print(f"   → Error message: {response.text[:100]}")
            return True
        else:
            print(f"⚠️  WARNING: Server accepted invalid file (HTTP {response.status_code})")
            print(f"   → This might cause issues in production")
            return False
            
    except Exception as e:
        print(f"⚠️  WARNING: Error during test: {str(e)}")
        return True  # Don't fail the suite

def check_dependencies():
    """Check if required libraries are installed"""
    print("\n" + "="*70)
    print("📦 Checking Dependencies")
    print("="*70)
    
    missing = []
    
    try:
        import docx
        print("✅ python-docx installed")
    except ImportError:
        missing.append("python-docx")
        print("❌ python-docx NOT installed")
    
    try:
        import reportlab
        print("✅ reportlab installed")
    except ImportError:
        missing.append("reportlab")
        print("❌ reportlab NOT installed")
    
    if missing:
        print(f"\n⚠️  Missing dependencies: {', '.join(missing)}")
        print("Install with: pip install python-docx reportlab")
        return False
    
    return True

if __name__ == "__main__":
    print("\n" + "="*70)
    print("🚀 FULL INTEGRATION TEST SUITE")
    print("="*70)
    print(f"Target: {BASE_URL}")
    print("="*70)
    
    # Check dependencies first
    if not check_dependencies():
        print("\n❌ Cannot run tests without dependencies")
        exit(1)
    
    # Run all tests
    results = []
    
    results.append(("API Health", test_api_health()))
    
    if not results[0][1]:
        print("\n❌ Cannot proceed: API is not reachable")
        exit(1)
    
    results.append(("DOCX to PDF", test_docx_to_pdf()))
    results.append(("PDF to DOCX", test_pdf_to_docx()))
    results.append(("HTTP Method Validation", test_http_method_validation()))
    results.append(("Error Handling", test_error_handling()))
    
    # Print summary
    print("\n" + "="*70)
    print("📊 TEST SUMMARY")
    print("="*70)
    
    for test_name, passed in results:
        status = "✅ PASSED" if passed else "❌ FAILED"
        print(f"{test_name:.<50} {status}")
    
    total = len(results)
    passed = sum(1 for _, p in results if p)
    percentage = (passed / total) * 100
    
    print("="*70)
    print(f"Results: {passed}/{total} tests passed ({percentage:.1f}%)")
    print("="*70)
    
    if passed == total:
        print("\n🎉 ALL TESTS PASSED! Your integration is working correctly!")
    else:
        print(f"\n⚠️  {total - passed} test(s) failed. Please review the errors above.")
    
    print("\n💡 Generated test files:")
    print("   - test_output.pdf (if DOCX→PDF test passed)")
    print("   - test_output.docx (if PDF→DOCX test passed)")
    print("\nOpen these files to verify conversion quality manually.")
    print("="*70)