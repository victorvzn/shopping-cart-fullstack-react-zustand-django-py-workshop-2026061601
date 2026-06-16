# Taller: Construye un carrito de compras profesional con React, Zustand, Django y Python

> [!NOTE]
> **Taller demostrativo**

* Bootcamp: Desarrollo Web Fullstack con Python Elearning
* Temas: React, Zustand, Python, Django, API Rest

### I. Objetivos para nuestro BACKEND con Python y Django

* [ ] 1. Clonar el repositorio del taller
  ```bash
  git clone https://github.com/victorvzn/shopping-cart-fullstack-react-zustand-django-py-workshop-2026061601.git
  cd shopping-cart-fullstack-react-zustand-django-py-workshop-2026061601
  ```
* [ ] 2. Verificamos que tenemos Python instalado
  ```bash
  python --version
  ```
* [ ] 3. Nos ubicamos en el directorio del proyecto backend
  ```bash
  cd shopping-cart-api
  ```
* [ ] 4. Creamos el entorno virtual para python, activamos e instalamos las dependencias de Python y Django
  **Windows**
  ```bash
  python -m venv venv
  source venv/Scripts/activate
  pip install -r requirements.txt
  ```

  **Linux o MacOS**
  ```bash
  python -m venv venv
  source venv/bin/activate
  pip install -r requirements.txt
  ```

* [ ] Ahora generemos la primera migracion que incluye el modelo **Products** y **Orders**
  ```bash
  python manage.py makemigrations

  python manage.py migrate
  ```

* [ ] Ahora cargamos los datos de prueba para el modelo Products y el modelo auth.users con un usuario de prueba
  ```bash
  python manage.py loaddata products.json
  python manage.py loaddata orders.json
  ```
* [ ] Ahora podemos iniciar el servidor de desarrollo
  ```bash
  python manage.py runserver
  ```
* [ ] Ahora podemos acceder a la parte administrativa de Django con las siguientes credenciales
  ```bash
  http://127.0.0.1:8000/admin/
  ```
  > [!NOTE]
  > **Credenciales de administrador**
  > **username:** admin
  > **password:** admin

### II. Objetivos para nuestro FRONTEND con React

* [ ] 1. Abrimos otra terminal/consola y nos ubicamos en el directorio del proyecto frontend
  ```bash
  cd shopping-cart-app
  ```
* [ ] 2. Instalar las dependencias de React
  ```bash
  npm install
  ```
* [ ] 3. Iniciamos el servidor de desarrollo
  ```bash
  npm run dev
  ```

### Recursos

* [React](https://react.dev/)
* [Python](https://www.python.org/)
* [Django](https://www.djangoproject.com/)
* [Django REST Framework](https://www.django-rest-framework.org/)
* [dbdiagram.io](https://dbdiagram.io/)
* [ui.shadcn](https://ui.shadcn.com/docs/installation/vite#scaffold-with-cli)

### Créditos
* Docente: Victor Villazón - Junio 2026


### Comandos adicionales

```bash
python manage.py createsuperuser
```