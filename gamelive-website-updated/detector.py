import cv2
import json
import os

VIDEO = "test-match.mp4"

# Scoreboard location (top-left)
X1, Y1 = 0, 0
X2, Y2 = 250, 100

CHECK_EVERY_SECONDS = 1
CHANGE_THRESHOLD = 18

def detect_changes():
    video = cv2.VideoCapture(VIDEO)

    if not video.isOpened():
        print("Could not open video.")
        return

    fps = video.get(cv2.CAP_PROP_FPS)
    total = video.get(cv2.CAP_PROP_FRAME_COUNT)

    if fps <= 0 or total <= 0:
        print("Invalid video.")
        video.release()
        return

    duration = int(total / fps)
    previous = None
    events = []

    for second in range(0, duration, CHECK_EVERY_SECONDS):
        video.set(cv2.CAP_PROP_POS_MSEC, second * 1000)
        success, frame = video.read()

        if not success:
            continue

        crop = frame[Y1:Y2, X1:X2]
        gray = cv2.cvtColor(crop, cv2.COLOR_BGR2GRAY)
        gray = cv2.resize(gray, (250, 100))

        if previous is not None:
            difference = cv2.absdiff(previous, gray)
            change = difference.mean()

            if change > CHANGE_THRESHOLD:
                events.append({
                    "time_seconds": second,
                    "type": "possible_scoreboard_change"
                })
                print("Possible change:", second, "seconds")

        previous = gray

    video.release()

    with open("match-events.json", "w") as file:
        json.dump(events, file, indent=4)

    print("Scan complete!")
    print("Events saved:", len(events))

if __name__ == "__main__":
    detect_changes()