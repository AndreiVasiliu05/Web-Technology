# Proiect Django – Laboratoarele 8, 9, 10

## Pornire (Windows, PowerShell, din folderul `demo`)

```
py -m venv .venv
.venv\Scripts\python -m pip install django
.venv\Scripts\python manage.py makemigrations
.venv\Scripts\python manage.py migrate
.venv\Scripts\python manage.py runserver
```

Deschide http://127.0.0.1:8000/ (pagina de loading te duce singură la login).
Login de test (validarea din `login_js.js`): `ion.popescu@e-uvt.ro` / `Parola1!`.

Opțional, pentru panoul `/admin/` (recenziile apar și acolo):
```
.venv\Scripts\python manage.py createsuperuser
```

## Compilarea TypeScript (din folderul `demo`)

```
npx tsc --strict --target es2020 --outDir myapp/static/JS myapp/static/TS/meals.ts
npx tsc --strict --target es2020 --outDir myapp/static/JS myapp/static/TS/galerie.ts
npx tsc --strict --target es2020 --outDir myapp/static/JS myapp/static/TS/cursor.ts
```

`--target es2020` e necesar: fără el, `tsc` compilează pentru ES5 și dă eroare la `async`/`await`.
Fișierele `.js` sunt deja compilate în `myapp/static/JS/`.

## Ce conține

| Laborator | Ce s-a făcut |
| --- | --- |
| 8 | proiectul `demo` + aplicația `myapp`; paginile în `myapp/templates/html/`, CSS/JS/TS/MEDIA în `myapp/static/`; o funcție în `views.py` și o rută în `urls.py` pentru fiecare pagină; `{% static %}` și `{% url %}` în toate paginile |
| 9 | pagina `/retete/` cu TheMealDB: interfețe TypeScript, `getJSON` cu `response.ok` și timeout de 5 s (`AbortController`), afișare cu `createElement` + `textContent`, ultima căutare salvată în `localStorage`, bonus Export CSV |
| 10 | modelul `Review`, `ReviewForm` (`forms.py`), adăugare / editare / ștergere recenzii, lista pe pagina Home, CSS pentru paginile noi |
