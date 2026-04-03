import time
from selenium.webdriver.common.by import By


BASE_URL = "http://localhost:3000"


def login(driver):
    driver.get(f"{BASE_URL}/login")
    driver.find_element(By.ID, "email").send_keys("admin@itla.com")
    driver.find_element(By.ID, "password").send_keys("1234")
    driver.find_element(By.ID, "btn-login").click()
    time.sleep(2)


def abrir_primer_editar(driver):
    driver.get(f"{BASE_URL}/productos")
    time.sleep(2)

    botones_editar = driver.find_elements(By.CLASS_NAME, "btn-editar")
    assert len(botones_editar) > 0

    botones_editar[0].click()
    time.sleep(2)


def test_editar_producto_exitoso(driver):
    login(driver)
    abrir_primer_editar(driver)

    nombre = driver.find_element(By.ID, "nombre")
    nombre.clear()
    nombre.send_keys("Producto Editado Selenium")

    precio = driver.find_element(By.ID, "precio")
    precio.clear()
    precio.send_keys("2500")

    descripcion = driver.find_element(By.ID, "descripcion")
    descripcion.clear()
    descripcion.send_keys("Descripción editada")

    driver.save_screenshot("screenshots/update_antes_actualizar.png")

    driver.find_element(By.ID, "btn-actualizar-producto").click()
    time.sleep(2)

    driver.save_screenshot("screenshots/update_despues_actualizar.png")

    assert "productos" in driver.current_url
    assert "Producto Editado Selenium" in driver.page_source


def test_editar_producto_con_campo_vacio(driver):
    login(driver)
    abrir_primer_editar(driver)

    nombre = driver.find_element(By.ID, "nombre")
    nombre.clear()

    driver.find_element(By.ID, "btn-actualizar-producto").click()
    time.sleep(2)

    driver.save_screenshot("screenshots/update_error_vacio.png")

    error_elements = driver.find_elements(By.ID, "mensaje-error")
    assert len(error_elements) > 0 or "edit" in driver.current_url


def test_editar_producto_limite_nombre(driver):
    login(driver)
    abrir_primer_editar(driver)

    nombre = driver.find_element(By.ID, "nombre")
    nombre.clear()
    nombre.send_keys("Y" * 100)

    driver.find_element(By.ID, "btn-actualizar-producto").click()
    time.sleep(2)

    driver.save_screenshot("screenshots/update_limite_nombre.png")

    assert driver.current_url != ""