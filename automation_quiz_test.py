# automation_quiz_test.py
# Usage: update the local file path below before running
from selenium import webdriver
from selenium.webdriver.common.by import By
import time
import os

# --- UPDATE THIS to your local index.html absolute path ---
# Examples:
# Windows: file:///C:/Users/yourname/Frugal_Quiz_Project/index.html
# Linux: file:///home/yourname/Frugal_Quiz_Project/index.html
LOCAL_FILE = "file:///REPLACE_WITH_YOUR_FULL_PATH/index.html"

# Change this to the path of your chromedriver if needed
driver = webdriver.Chrome()

driver.get(LOCAL_FILE)
time.sleep(1)
print("URL:", driver.current_url)
print("Title:", driver.title)

# Start quiz
start_btn = driver.find_element(By.ID, "start-btn")
start_btn.click()
time.sleep(1)

# Wait for first question and take screenshot
driver.save_screenshot("quiz_start.png")

# Loop through questions by clicking the first available option each time
for i in range(10):  # safe max, will break earlier
    time.sleep(1)
    # take screenshot of question and timer
    driver.save_screenshot(f"question_{i+1}.png")
    # choose the first option element (if exists)
    options = driver.find_elements(By.CLASS_NAME, "option")
    if not options:
        break
    options[0].click()
    time.sleep(0.5)
    # next screen loads automatically in our code; loop continues
    # break when result screen detected
    if "Quiz Completed!" in driver.page_source:
        break

time.sleep(1)
driver.save_screenshot("quiz_result.png")
print("Screenshots saved: quiz_start.png, question_*.png, quiz_result.png")
driver.quit()
