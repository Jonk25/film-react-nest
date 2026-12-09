## Развёрнутое приложение

Приложение доступно по адресу:
[http://jonk.students.nomorepartiessite.ru/](http://jonk.students.nomorepartiessite.ru/)

API списка фильмов:
[http://jonk.students.nomorepartiessite.ru/api/afisha/films/](http://jonk.students.nomorepartiessite.ru/api/afisha/films/)

# FILM!

## Установка

### Бэкенд

Перейдите в папку с исходным кодом бэкенда

`cd backend`

Установите зависимости (точно такие же, как в package-lock.json) помощью команд

`npm ci` или `yarn install --frozen-lockfile`

Создайте `.env` файл из примера `.env.example`, в нём укажите:

* `DATABASE_DRIVER` - тип драйвера СУБД - в нашем случае это `mongodb` 
* `DATABASE_URL` - адрес СУБД MongoDB, например `mongodb://127.0.0.1:27017/practicum`.  

MongoDB должна быть установлена и запущена.

Запустите бэкенд:

`npm start:debug`

Для проверки отправьте тестовый запрос с помощью Postman или `curl`.




