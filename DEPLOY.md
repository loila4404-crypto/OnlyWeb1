# 🚀 Инструкция по деплою сайта

## Вариант 1: GitHub Pages (Рекомендуется)

### Шаг 1: Создай репозиторий
1. Зайди на https://github.com/new
2. Название: `onlyfans-liker-website` (или любое другое)
3. Сделай репозиторий **публичным**
4. Нажми "Create repository"

### Шаг 2: Загрузи файлы
```bash
cd C:\Users\DolceVideo-2\Desktop\OnlyWeb
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/ТВОЙ-USERNAME/onlyfans-liker-website.git
git push -u origin main
```

### Шаг 3: Включи GitHub Pages
1. Зайди в Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main` / `/ (root)`
4. Сохрани

### Шаг 4: Подключи домен Squarespace
1. В GitHub Pages Settings → Custom domain
2. Добавь: `synthesizer-clover-czkw.squarespace.com`
3. В Squarespace DNS добавь CNAME:
   - Имя: `@`
   - Значение: `ТВОЙ-USERNAME.github.io`

---

## Вариант 2: Netlify (Проще всего!)

### Шаг 1: Регистрация
1. Зайди на https://app.netlify.com
2. Зарегистрируйся через GitHub

### Шаг 2: Деплой
1. Нажми "Add new site" → "Deploy manually"
2. Перетащи папку `OnlyWeb` в окно
3. Сайт будет доступен по адресу: `random-name.netlify.app`

### Шаг 3: Подключи домен
1. Site settings → Domain management
2. Add custom domain → `synthesizer-clover-czkw.squarespace.com`
3. Следуй инструкциям Netlify для настройки DNS

---

## Вариант 3: Vercel

1. Зайди на https://vercel.com
2. Import Git Repository
3. Выбери репозиторий с сайтом
4. Deploy
5. В настройках добавь свой домен

---

## ⚠️ Важно!

**Squarespace встроенный домен** (`synthesizer-clover-czkw.squarespace.com`) может не работать с внешним хостингом напрямую.

**Лучше купить свой домен** (например, через Namecheap, GoDaddy) и подключить его к GitHub Pages/Netlify.

---

## 📝 После деплоя

Обнови пути к файлам в `downloads/` - они должны быть относительными:
- ✅ `downloads/file.zip` 
- ❌ `C:/Users/.../downloads/file.zip`

