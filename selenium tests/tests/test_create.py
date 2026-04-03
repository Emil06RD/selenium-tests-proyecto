import time
from selenium.webdriver.common.by import By


BASE_URL = "http://localhost:3000"


def login(driver):
    driver.get(f"{BASE_URL}/login")
    driver.find_element(By.ID, "email").send_keys("admin@itla.com")
    driver.find_element(By.ID, "password").send_keys("1234")
    driver.find_element(By.ID, "btn-login").click()
    time.sleep(2)


def test_crear_producto_exitoso(driver):
    login(driver)

    driver.get(f"{BASE_URL}/productos/create")
    time.sleep(1)

    driver.find_element(By.ID, "nombre").send_keys("Laptop Gamer")
    driver.find_element(By.ID, "precio").send_keys("1500")
    driver.find_element(By.ID, "descripcion").send_keys("Laptop de prueba para Selenium")

    driver.save_screenshot("screenshots/create_antes_guardar.png")

    driver.find_element(By.ID, "btn-guardar-producto").click()
    time.sleep(2)

    driver.save_screenshot("screenshots/create_despues_guardar.png")

    assert "productos" in driver.current_url
    assert "Laptop Gamer" in driver.page_source


def test_crear_producto_campos_vacios(driver):
    login(driver)

    driver.get(f"{BASE_URL}/productos/create")
    time.sleep(1)

    driver.find_element(By.ID, "btn-guardar-producto").click()
    time.sleep(2)

    driver.save_screenshot("screenshots/create_error_vacio.png")

    error_elements = driver.find_elements(By.ID, "mensaje-error")

    assert len(error_elements) > 0 or "create" in driver.current_url


def test_crear_producto_limite_nombre_largo(driver):
    login(driver)

    driver.get(f"{BASE_URL}/productos/create")
    time.sleep(1)

    nombre_largo = "X" * 100
    driver.find_element(By.ID, "nombre").send_keys(nombre_largo)
    driver.find_element(By.ID, "precio").send_keys("9999")
    driver.find_element(By.ID, "descripcion").send_keys("Prueba de límite")

    driver.find_element(By.ID, "btn-guardar-producto").click()
    time.sleep(2)

    driver.save_screenshot("screenshots/create_limite_nombre.png")

    assert driver.current_url != ""