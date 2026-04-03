import time
from selenium.webdriver.common.by import By


def login(driver):
    driver.get("http://localhost:3000/login")
    driver.find_element(By.ID, "email").send_keys("admin@itla.com")
    driver.find_element(By.ID, "password").send_keys("1234")
    driver.find_element(By.ID, "btn-login").click()
    time.sleep(2)


def test_ver_lista_productos(driver):
    login(driver)

    driver.get("http://localhost:3000/productos")
    time.sleep(2)

    driver.save_screenshot("screenshots/read_lista_productos.png")

    tabla = driver.find_element(By.ID, "tabla-productos")
    assert tabla is not None


def test_ver_producto_existente(driver):
    login(driver)

    driver.get("http://localhost:3000/productos")
    time.sleep(2)

    driver.save_screenshot("screenshots/read_producto_existente.png")

    assert "producto" in driver.page_source.lower() or "precio" in driver.page_source.lower()


def test_lista_vacia_o_mensaje_sin_productos(driver):
    login(driver)

    driver.get("http://localhost:3000/productos")
    time.sleep(2)

    driver.save_screenshot("screenshots/read_sin_productos.png")

    body = driver.page_source
    assert ("mensaje-sin-productos" in body) or ("tabla-productos" in body)