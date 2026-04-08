// кнопка наверх
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    if (document.documentElement.scrollTop > 300) {
        if (topBtn) topBtn.style.display = "block";
    } else {
        if (topBtn) topBtn.style.display = "none";
    }
};

if (topBtn) {
    topBtn.onclick = function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
}

// ===== roadmap панель =====
document.addEventListener("DOMContentLoaded", function () {
    const overlay = document.getElementById("overlay");
    const infoPanel = document.getElementById("infoPanel");
    const panelTitle = document.getElementById("panelTitle");
    const panelContent = document.getElementById("panelContent");
    const closeBtn = document.getElementById("closeBtn");
    
    // Закрытие панели
    function closePanel() {
        infoPanel.classList.remove("active");
        overlay.classList.remove("active");
        document.body.style.overflow = "";
    }
    
    // Открытие панели
    function openPanel(title, content) {
        panelTitle.textContent = title;
        panelContent.innerHTML = content;
        infoPanel.classList.add("active");
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
    }
    
    // Закрытие по кнопке
    if (closeBtn) {
        closeBtn.onclick = closePanel;
    }
    
    // Закрытие по клику на затемнение
    if (overlay) {
        overlay.onclick = closePanel;
    }
    
    // Закрытие по Escape
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && infoPanel.classList.contains("active")) {
            closePanel();
        }
    });
    
    // Обработка кликов по темам
    const topics = document.querySelectorAll(".topic");
    
    topics.forEach(topic => {
        topic.addEventListener("click", function() {
            const title = this.getAttribute("data-title") || 
                         this.querySelector(".title")?.textContent.trim();
            
            if (title && window.roadmapData && window.roadmapData[title]) {
                openPanel(title, window.roadmapData[title].text);
            } else if (title) {
                openPanel(title, "<p>Информация временно недоступна</p>");
            }
        });
    });
});

// project
window.toggleProject = function (el) {
    const content = el.nextElementSibling;
    const isOpen = content.style.display === "block";
    content.style.display = isOpen ? "none" : "block";
    el.innerHTML = el.innerHTML.replace(isOpen ? "▲" : "▼", isOpen ? "▼" : "▲");
};

window.toggleCode = function (id, btn) {
    const block = document.getElementById(id);
    const isVisible = block.style.display === "block";
    
    if (isVisible) {
        block.style.display = "none";
        btn.innerHTML = "<span>Показать код</span>";
    } else {
        block.style.display = "block";
        btn.innerHTML = "<span>Скрыть код</span>";
        
        if (!block.textContent.trim()) {
            const codes = {
                calc: `a = float(input("Первое число: "))
b = float(input("Второе число: "))
op = input("Операция (+, -, *, /): ")

if op == "+":
    print(a + b)
elif op == "-":
    print(a - b)
elif op == "*":
    print(a * b)
elif op == "/":
    if b != 0:
        print(a / b)
    else:
        print("Ошибка: деление на ноль")`,
                
                pass: `import random

chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ123456789!@#$%"
password = ""

for i in range(12):
    password += random.choice(chars)

print("Ваш пароль:", password)`,
                
                todo: `tasks = []

while True:
    print("\\n1. Добавить задачу")
    print("2. Показать задачи")
    print("3. Выход")
    
    choice = input("Выбор: ")
    
    if choice == "1":
        task = input("Введите задачу: ")
        tasks.append(task)
        print("Задача добавлена!")
        
    elif choice == "2":
        if tasks:
            print("\\nВаши задачи:")
            for i, t in enumerate(tasks, 1):
                print(f"{i}. {t}")
        else:
            print("Список задач пуст")
            
    elif choice == "3":
        print("До свидания!")
        break
    else:
        print("Неверный выбор!")`,
                
                quiz: `score = 0

print("Викторина по Python\\n")

answer = input("1. Какой символ используется для комментария? ")
if answer == "#":
    score += 1

answer = input("2. Как вывести текст на экран? ")
if answer.lower() == "print()" or answer == "print":
    score += 1

answer = input("3. Какой тип данных у переменной x = 5? ")
if answer.lower() == "int":
    score += 1

print(f"\\nПравильных ответов: {score}/3")`,
                
                snake: `import pygame
import random

pygame.init()

WIDTH, HEIGHT = 600, 400
screen = pygame.display.set_mode((WIDTH, HEIGHT))
clock = pygame.time.Clock()

snake = [(100, 100)]
dx, dy = 10, 0
food = (random.randrange(0, WIDTH, 10), random.randrange(0, HEIGHT, 10))

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False
        elif event.type == pygame.KEYDOWN:
            if event.key == pygame.K_UP and dy == 0:
                dx, dy = 0, -10
            elif event.key == pygame.K_DOWN and dy == 0:
                dx, dy = 0, 10
            elif event.key == pygame.K_LEFT and dx == 0:
                dx, dy = -10, 0
            elif event.key == pygame.K_RIGHT and dx == 0:
                dx, dy = 10, 0
    
    screen.fill((0, 0, 0))
    for x, y in snake:
        pygame.draw.rect(screen, (0, 255, 0), (x, y, 10, 10))
    pygame.draw.rect(screen, (255, 0, 0), (food[0], food[1], 10, 10))
    pygame.display.flip()
    clock.tick(10)

pygame.quit()`
            };
            block.textContent = codes[id] || "Код будет добавлен позже";
        }
    }
};

// roadmap
window.roadmapData = {
    
"Основы Python": {
text: `
<h3>📌 Что это</h3>
<p>
Python – язык программирования, на котором ты пишешь команды для компьютера.
Компьютер сам ничего не делает, он просто выполняет инструкции, которые ты ему даёшь.
</p>

<h3>🎯 Зачем нужен</h3>
<ul>
<li>создание сайтов (backend)</li>
<li>игры и приложения</li>
<li>автоматизация (боты, скрипты)</li>
<li>анализ данных и AI</li>
</ul>

<h3>⚙ Как работает</h3>
<p>
Python выполняет код сверху вниз. Каждая строка является командой.
Если возникает ошибка, то программа останавливается.
</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>программа = последовательность действий</li>
<li>Python не "думает", он просто выполняет код</li>
<li>print() – выводит информацию на экран</li>
<li>input() – получает данные от пользователя</li>
<li>порядок строк влияет на результат</li>
</ul>

<pre>
name = input("Введите имя: ")
print("Привет,", name)
</pre>
`
},

"Базовый синтаксис": {
text: `
<h3>📌 Что это</h3>
<p>
Синтаксис – правила написания кода. Если их не соблюдать, программа не запустится.
</p>

<h3>🎯 Зачем нужен</h3>
<p>
Чтобы Python правильно понимал, что ты хочешь сделать.
</p>

<h3>⚙ Как работает</h3>
<p>
В Python важны отступы, они заменяют фигурные скобки, как в других языках.
</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>отступы показывают, какой код к чему относится</li>
<li>одинаковый уровень отступа = один блок</li>
<li># – комментарии (игнорируются программой)</li>
<li>ошибка синтаксиса = программа не запустится</li>
</ul>

<pre>
if True:
    print("Работает")
</pre>
`
},

"Переменные": {
text: `
<h3>📌 Что это</h3>
<p>
Переменная – имя, под которым хранится значение в памяти компьютера.
</p>

<h3>🎯 Зачем нужны</h3>
<p>
Чтобы сохранять данные и использовать их позже.
</p>

<h3>⚙ Как работают</h3>
<p>
Когда ты пишешь x = 10, Python создаёт значение 10 и связывает его с именем x.
</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>переменная – это ссылка на значение, а не "коробка"</li>
<li>значение можно менять (x = x + 1)</li>
<li>int – числа, str – текст, bool – логика</li>
<li>тип определяется автоматически</li>
<li>имя переменной должно быть понятным</li>
</ul>

<pre>
x = 10
x = x + 5
print(x)
</pre>
`
},

"Условия": {
text: `
<h3>📌 Что это</h3>
<p>
Условия позволяют программе выбирать, что делать в разных ситуациях.
</p>

<h3>🎯 Зачем нужны</h3>
<p>
Чтобы программа могла "принимать решения".
</p>

<h3>⚙ Как работают</h3>
<p>
Python проверяет выражение и получает True или False.
</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>== – сравнение, а не присваивание</li>
<li>условие всегда даёт True или False</li>
<li>if выполняется только при True</li>
<li>else – альтернативный вариант</li>
<li>and / or позволяют комбинировать условия</li>
</ul>

<pre>
age = 18

if age >= 18:
    print("Можно")
else:
    print("Нельзя")
</pre>
`
},

"Циклы": {
text: `
<h3>📌 Что это</h3>
<p>
Циклы позволяют повторять код много раз.
</p>

<h3>🎯 Зачем нужны</h3>
<p>
Чтобы не писать одинаковый код вручную.
</p>

<h3>⚙ Как работают</h3>
<ul>
<li>for – когда знаешь количество повторений</li>
<li>while – пока условие True</li>
</ul>

<h3>🧠 Что важно понять</h3>
<ul>
<li>range(n) создаёт числа от 0 до n-1</li>
<li>каждый повтор – итерация</li>
<li>break останавливает цикл</li>
<li>continue пропускает шаг</li>
<li>while может стать бесконечным</li>
</ul>

<pre>
for i in range(5):
    print(i)
</pre>
`
},

"Функции": {
text: `
<h3>📌 Что это</h3>
<p>
Функция – отдельный кусок кода, который выполняет одну задачу.
</p>

<h3>🎯 Зачем нужны</h3>
<p>
Чтобы не повторять код и делать программу понятнее.
</p>

<h3>⚙ Как работают</h3>
<p>
Ты создаёшь функцию через def и вызываешь её по имени.
</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>параметры – входные данные</li>
<li>return возвращает результат</li>
<li>функции делают код читаемым</li>
<li>одна функция = одна задача</li>
</ul>

<pre>
def add(a, b):
    return a + b
</pre>
`
},

"Структуры данных": {
text: `
<h3>📌 Что это</h3>
<p>
Это способы хранения нескольких значений.
</p>

<h3>🎯 Зачем нужны</h3>
<p>
Чтобы работать с большими наборами данных.
</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>списки – изменяемые</li>
<li>кортежи – неизменяемые</li>
<li>множества – уникальные значения</li>
<li>словари – ключ → значение</li>
<li>выбор структуры зависит от задачи</li>
</ul>
`
},

"Списки": {
text: `
<h3>📌 Что это</h3>
<p>
Список – коллекция элементов.
</p>

<h3>⚙ Как работает</h3>
<p>
Каждый элемент имеет индекс (начиная с 0).
</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>append() добавляет элемент</li>
<li>remove() удаляет</li>
<li>можно изменять элементы</li>
<li>можно хранить любые типы</li>
</ul>

<pre>
a = [1,2,3]
a.append(4)
</pre>
`
},

"Кортежи": {
text: `
<h3>📌 Что это</h3>
<p>
Кортеж – это как список, но его нельзя изменить после создания.
</p>

<h3>🎯 Зачем нужен</h3>
<p>
Когда данные должны быть защищены от случайных изменений. Например, дни недели или координаты.
</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>создаётся в круглых скобках: days = ("пн", "вт", "ср")</li>
<li>работает быстрее списка и занимает меньше памяти</li>
<li>может быть ключом в словаре (в отличие от списка)</li>
<li>нельзя добавить, удалить или изменить элемент</li>
</ul>

<pre>
days = ("пн", "вт", "ср")
print(days[0])  # "пн"
# days[0] = "вс"  # будет ошибка!
</pre>
`
},

"Множества": {
text: `
<h3>📌 Что это</h3>
<p>
Хранят только уникальные значения.
</p>

<h3>🎯 Зачем нужно</h3>
<p>
Удалять повторяющиеся элементы и быстро проверять наличие чего-либо.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>создаётся через {} или set()</li>
<li>автоматически убирает дубликаты</li>
<li>операции: | (объединение), & (пересечение), - (разность)</li>
<li>очень быстрая проверка: if элемент in множество</li>
</ul>

<pre>
numbers = [1, 2, 2, 3]
unique = set(numbers)  # {1, 2, 3}

fruits = {"яблоко", "банан"}
if "яблоко" in fruits:
    print("Есть!")
</pre>
`
},

"Словари": {
text: `
<h3>📌 Что это</h3>
<p>
Хранят данные в формате "ключ → значение".
</p>

<h3>🎯 Зачем нужны</h3>
<p>Быстро находить значение по уникальному ключу.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>создаётся через {}: {"ключ": "значение"}</li>
<li>доступ: словарь["ключ"]</li>
<li>ключи уникальны и неизменяемы (строки, числа)</li>
<li>можно добавлять и изменять пары</li>
</ul>

<pre>
student = {"name": "Анна", "age": 16}
print(student["name"])  # Анна
student["grade"] = 10   # добавили новую пару
</pre>
`
},

"Модули": {
text: `
<h3>📌 Что это</h3>
<p>
Файлы с кодом, которые можно подключать. В нём могут быть функции, переменные, классы.
</p>

<h3>🎯 Зачем нужны</h3>
<p>Чтобы не писать всё в одном файле и переиспользовать код в разных проектах.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>import math – подключить весь модуль</li>
<li>from math import sqrt – только нужную функцию</li>
<li>бывают встроенные (random, datetime) и свои</li>
</ul>

<pre>
import math
print(math.sqrt(25))  # 5.0

from random import randint
print(randint(1, 10))
</pre>
`
},

"Встроенные": {
text: `
<h3>📌 Что это</h3>
<p>Модули, уже встроенные в Python.</p>

<h3>🎯 Зачем нужны</h3>
<p>Решают частые задачи: даты, случайные числа, работа с файлами.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>random – случайные числа</li>
<li>datetime – даты и время</li>
<li>math – математика (sqrt, pi)</li>
<li>os – работа с файлами и папками</li>
<li>json – работа с популярным форматом данных</li>
</ul>

<pre>
import random
import datetime

print(random.randint(1, 100))      # случайное число
print(datetime.datetime.now())     # текущая дата и время
</pre>
`
},

"Пользовательские": {
text: `
<h3>📌 Что это</h3>
<p>Модули, которые создаёшь сам. Каждый .py файл является модулем.</p>

<h3>🎯 Зачем нужны</h3>
<p>Разбивать большой проект на несколько файлов. Так код понятнее и проще в поддержке.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>создай файл my_tools.py, напиши там функции</li>
<li>в другом файле напиши import my_tools</li>
<li>модуль должен лежать в той же папке</li>
</ul>
`
},

"ООП": {
text: `
<h3>📌 Что это</h3>
<p>Объектно-ориентированное программирование – способ организации кода через объекты.</p>

<h3>🎯 Зачем нужно</h3>
<p>Писать понятный код, который легко переиспользовать и расширять. Особенно в больших проектах.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>класс – шаблон (чертёж)</li>
<li>объект – экземпляр класса (конкретная деталь)</li>
<li>методы – функции внутри класса</li>
<li>свойства – переменные внутри объекта</li>
</ul>

<pre>
class Student:
    def __init__(self, name):
        self.name = name

anna = Student("Анна")
print(anna.name)  # Анна
</pre>
`
},

"Классы": {
text: `
<h3>📌 Что это</h3>
<p>Шаблон объектов.</p>

<h3>🎯 Зачем нужны</h3>
<p>Создавать много однотипных объектов. 
Один раз описал класс "Кот" – получил 100 котов с разными именами.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>class – ключевое слово</li>
<li>__init__ – задаёт начальные свойства</li>
<li>self – ссылка на сам объект</li>
</ul>

<pre>
class Book:
    def __init__(self, title, author):
        self.title = title
        self.author = author

book1 = Book("Война и мир", "Толстой")
print(book1.title)   # Война и мир
print(book1.author)  # Толстой
</pre>
`
},

"Методы": {
text: `
<h3>📌 Что это</h3>
<p>Функции внутри класса.
Они описывают, что умеет делать объект.</p>

<h3>🎯 Зачем нужны</h3>
<p>Чтобы объекты могли выполнять действия: изменять свои свойства, что-то вычислять.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>первый параметр метода – self (ссылка на объект)</li>
<li>через self получаем доступ к свойствам и другим методам</li>
<li>методы могут принимать дополнительные аргументы</li>
</ul>
`
},

"Наследование": {
text: `
<h3>📌 Что это</h3>
<p>Один класс использует другой.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>class Dog(Animal): – Dog наследует от Animal</li>
<li>можно переопределять методы родителя</li>
<li>super() – вызывает метод родительского класса</li>
</ul>

<pre>
class Animal:
    def make_sound(self):
        print("Звук")

class Dog(Animal):
    def make_sound(self):
        print("Гав-гав!")

dog = Dog()
dog.make_sound()  # Гав-гав!
</pre>
`
},

"Django": {
text: `
<h3>📌 Что это</h3>
<p>Мощный фреймворк для создания сайтов. Даёт всё необходимое "из коробки".</p>

<h3>🎯 Зачем нужен</h3>
<p>Для больших сайтов. Есть админ-панель, работа с БД, авторизация – почти всё готово.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>MVT: Model (данные), View (логика), Template (внешний вид)</li>
<li>ORM – работа с БД через Python, а не SQL</li>
<li>используется Instagram, Pinterest</li>
</ul>
`
},

"Flask": {
text: `
<h3>📌 Что это</h3>
<p>Лёгкий и гибкий фреймворк для сайтов и API. Даёт только самое необходимое.</p>

<h3>🎯 Зачем нужен</h3>
<p>Для небольших проектов и API. Ты сам решаешь, что подключать.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>минималистичный – легко начать</li>
<li>подходит для создания API</li>
<li>используется Netflix, Uber</li>
</ul>
`
},

"FastAPI": {
text: `
<h3>📌 Что это</h3>
<p>Современный фреймворк для API на Python. Очень быстрый.</p>

<h3>🎯 Зачем нужен</h3>
<p>Для создания бэкенда мобильных приложений и современных сайтов.
 Автоматически проверяет данные и создаёт документацию.</p>

<h3>🧠 Что важно понять</h3>
<ul>
<li>один из самых быстрых Python-фреймворков</li>
<li>автоматическая документация по адресу /docs</li>
<li>поддерживает асинхронность</li>
</ul>
`
}

};