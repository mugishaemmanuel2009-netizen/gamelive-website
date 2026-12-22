import easyocr
import cv2

reader = easyocr.Reader(['en'], gpu=False)

image = cv2.imread("scoreboard-1min.jpg")

if image is None:
    print("Screenshot not found!")
else:
    # Enlarge the scoreboard
    image = cv2.resize(image, None, fx=4, fy=4)

    # Read digits only
    results = reader.readtext(
        image,
        allowlist="0123456789-:"
    )

    print("\nDETECTED SCORE:")
    for result in results:
        print(result[1])