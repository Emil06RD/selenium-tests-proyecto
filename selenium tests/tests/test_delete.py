import time
from selenium.webdriver.common.by import By


BASE_URL = "http://localhost:3000"


def login(driver):
    driver.get(f"{BASE_URL}/login")
    driver.find_element(By.ID, "email").send_keys("admin@itla.com")
    driver.find_element(By.ID, "password").send_keys("1234")
    driver.find_element(By.ID, "btn-login").click()
    time.sleep(2)


def obtener_primer_boton_eliminar(driver):
    driver.get(f"{BASE_URL}/productos")
    time.sleep(2)

    botones_eliminar = driver.find_elements(By.CLASS_NAME, "btn-eliminar")
    assert len(botones_eliminar) > 0

    return botones_eliminar[0]


def test_eliminar_producto_exitoso(driver):
    login(driver)

    driver.save_screenshot("screenshots/delete_antes_eliminar.png")

    boton = obtener_primer_boton_eliminar(driver)
    boton.click()

    alert = driver.switch_to.alert
    alert.accept()

    time.sleep(2)

    driver.save_screenshot("screenshots/delete_despues_eliminar.png")

    assert "productos" in driver.current_url


def test_eliminar_producto_y_verificar_cambio(driver):
    login(driver)

    driver.get(f"{BASE_URL}/productos")
    time.sleep(2)

    pagina_antes = driver.page_source

    botones_eliminar = driver.find_elements(By.CLASS_NAME, "btn-eliminar")
    assert len(botones_eliminar) > 0

    botones_eliminar[0].click()

    alert = driver.switch_to.alert
    alert.accept()

    time.sleep(2)

    pagina_despues = driver.page_source

    driver.save_screenshot("screenshots/delete_verificacion.png")

    assert pagina_antes != pagina_despues


def test_eliminar_producto_limite_ultimo_registro(driver):
    login(driver)

    driver.get(f"{BASE_URL}/productos")
    time.sleep(2)

    botones_eliminar = driver.find_elements(By.CLASS_NAME, "btn-eliminar")

    if len(botones_eliminar) == 1:
        botones_eliminar[0].click()

        alert = driver.switch_to.alert
        alert.accept()

        time.sleep(2)

        driver.save_screenshot("screenshots/delete_ultimo_registro.png")
        assert "productos" in driver.current_url
    else:
        assert True