import time
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC


def test_login_exitoso(driver):
    driver.get("http://localhost:3000/login")

    driver.find_element(By.ID, "email").send_keys("admin@itla.com")
    driver.find_element(By.ID, "password").send_keys("1234")

    driver.save_screenshot("screenshots/login_antes.png")

    driver.find_element(By.ID, "btn-login").click()
    time.sleep(2)

    driver.save_screenshot("screenshots/login_despues.png")

    assert "dashboard" in driver.current_url


def test_login_incorrecto(driver):
    driver.get("http://localhost:3000/login")

    driver.find_element(By.ID, "email").send_keys("mal@test.com")
    driver.find_element(By.ID, "password").send_keys("incorrecto")
    driver.find_element(By.ID, "btn-login").click()
    time.sleep(2)

    driver.save_screenshot("screenshots/login_error.png")

    error_elements = driver.find_elements(By.ID, "mensaje-error")
    assert len(error_elements) > 0 and error_elements[0].text != ""


def test_login_campos_vacios(driver):
    driver.get("http://localhost:3000/login")

    driver.find_element(By.ID, "btn-login").click()
    time.sleep(2)

    driver.save_screenshot("screenshots/login_vacio.png")

    error_elements = driver.find_elements(By.ID, "mensaje-error")
    assert len(error_elements) > 0 or "login" in driver.current_url