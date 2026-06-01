// ============================================================
// LOYIHALAR
// ============================================================
window.PROJECTS = [
{
  id: 1,
  title: "Kalkulyator",
  desc: "To'liq ishlaydigan kalkulyator",
  difficulty: "Oson",
  time: "2-3 soat",
  icon: "🧮",
  topics: ["grid","Button","Entry","lambda"],
  steps: ["Interfeys yaratish","Tugmalar joylash","Hisoblash logikasi","Xatolarni boshqarish"],
  code: `import tkinter as tk

def click(val):
    current = entry.get()
    if val == "=":
        try:
            result = eval(current)
            entry.delete(0, tk.END)
            entry.insert(0, str(result))
        except Exception:
            entry.delete(0, tk.END)
            entry.insert(0, "Xato!")
    elif val == "C":
        entry.delete(0, tk.END)
    elif val == "⌫":
        entry.delete(len(current)-1, tk.END)
    else:
        entry.insert(tk.END, val)

root = tk.Tk()
root.title("Kalkulyator")
root.resizable(False, False)
root.configure(bg="#1e1e2e")

entry = tk.Entry(root, font=("Consolas", 22), bd=0, bg="#313244",
                 fg="#cdd6f4", insertbackground="#cdd6f4",
                 justify="right", relief="flat")
entry.grid(row=0, column=0, columnspan=4, sticky="nsew", padx=10, pady=10, ipady=14)

buttons = [
    ("C",  "#f38ba8"), ("⌫", "#fab387"), ("%",  "#a6e3a1"), ("/",  "#89b4fa"),
    ("7",  "#313244"), ("8", "#313244"), ("9",  "#313244"), ("*",  "#89b4fa"),
    ("4",  "#313244"), ("5", "#313244"), ("6",  "#313244"), ("-",  "#89b4fa"),
    ("1",  "#313244"), ("2", "#313244"), ("3",  "#313244"), ("+",  "#89b4fa"),
    ("00", "#313244"), ("0", "#313244"), (".",  "#313244"), ("=",  "#a6e3a1"),
]

for i, (text, color) in enumerate(buttons):
    r, c = divmod(i, 4)
    btn = tk.Button(root, text=text, font=("Consolas", 16, "bold"),
                    bg=color, fg="#1e1e2e", activebackground="#cdd6f4",
                    relief="flat", bd=0, width=4, height=2,
                    command=lambda v=text: click(v))
    btn.grid(row=r+1, column=c, padx=4, pady=4)

root.mainloop()`,
  plain: `import tkinter as tk\n\ndef click(val):\n    current = entry.get()\n    if val == "=":\n        try:\n            result = eval(current)\n            entry.delete(0, tk.END)\n            entry.insert(0, str(result))\n        except Exception:\n            entry.delete(0, tk.END)\n            entry.insert(0, "Xato!")\n    elif val == "C":\n        entry.delete(0, tk.END)\n    elif val == "⌫":\n        entry.delete(len(current)-1, tk.END)\n    else:\n        entry.insert(tk.END, val)\n\nroot = tk.Tk()\nroot.title("Kalkulyator")\nroot.resizable(False, False)\nroot.configure(bg="#1e1e2e")\n\nentry = tk.Entry(root, font=("Consolas", 22), bd=0, bg="#313244",\n                 fg="#cdd6f4", insertbackground="#cdd6f4",\n                 justify="right", relief="flat")\nentry.grid(row=0, column=0, columnspan=4, sticky="nsew", padx=10, pady=10, ipady=14)\n\nbuttons = [\n    ("C",  "#f38ba8"), ("⌫", "#fab387"), ("%",  "#a6e3a1"), ("/",  "#89b4fa"),\n    ("7",  "#313244"), ("8", "#313244"), ("9",  "#313244"), ("*",  "#89b4fa"),\n    ("4",  "#313244"), ("5", "#313244"), ("6",  "#313244"), ("-",  "#89b4fa"),\n    ("1",  "#313244"), ("2", "#313244"), ("3",  "#313244"), ("+",  "#89b4fa"),\n    ("00", "#313244"), ("0", "#313244"), (".",  "#313244"), ("=",  "#a6e3a1"),\n]\n\nfor i, (text, color) in enumerate(buttons):\n    r, c = divmod(i, 4)\n    btn = tk.Button(root, text=text, font=("Consolas", 16, "bold"),\n                    bg=color, fg="#1e1e2e", activebackground="#cdd6f4",\n                    relief="flat", bd=0, width=4, height=2,\n                    command=lambda v=text: click(v))\n    btn.grid(row=r+1, column=c, padx=4, pady=4)\n\nroot.mainloop()`,
},

{
  id: 2,
  title: "Not daftari",
  desc: "To'liq ishlaydigan matn muharriri",
  difficulty: "Oson",
  time: "2-3 soat",
  icon: "📝",
  topics: ["Text","Menu","filedialog","messagebox"],
  steps: ["Menyu yaratish","Fayl ochish","Fayl saqlash","Yangilash tekshiruvi"],
  code: `import tkinter as tk
from tkinter import filedialog, messagebox

current_file = None
modified = False

def new_file():
    global current_file, modified
    if modified:
        if not messagebox.askyesno("Ogohlantirish", "Saqlash kerakmi?"):
            return
    text.delete("1.0", tk.END)
    current_file = None
    modified = False
    root.title("Not daftari - Yangi fayl")

def open_file():
    global current_file, modified
    path = filedialog.askopenfilename(filetypes=[("Matn fayllari","*.txt"),("Barchasi","*.*")])
    if path:
        with open(path, "r", encoding="utf-8") as f:
            text.delete("1.0", tk.END)
            text.insert("1.0", f.read())
        current_file = path
        modified = False
        root.title(f"Not daftari - {path}")

def save_file():
    global current_file, modified
    if current_file:
        with open(current_file, "w", encoding="utf-8") as f:
            f.write(text.get("1.0", tk.END))
        modified = False
        root.title(f"Not daftari - {current_file}")
    else:
        save_as()

def save_as():
    global current_file, modified
    path = filedialog.asksaveasfilename(defaultextension=".txt",
           filetypes=[("Matn fayllari","*.txt"),("Barchasi","*.*")])
    if path:
        current_file = path
        save_file()

def on_change(event=None):
    global modified
    modified = True
    root.title("Not daftari - * o'zgartirilgan")

root = tk.Tk()
root.title("Not daftari - Yangi fayl")
root.geometry("800x600")

menubar = tk.Menu(root)
file_menu = tk.Menu(menubar, tearoff=0)
file_menu.add_command(label="Yangi      Ctrl+N", command=new_file)
file_menu.add_command(label="Ochish     Ctrl+O", command=open_file)
file_menu.add_command(label="Saqlash    Ctrl+S", command=save_file)
file_menu.add_command(label="Saqlash as...",      command=save_as)
file_menu.add_separator()
file_menu.add_command(label="Chiqish",            command=root.quit)
menubar.add_cascade(label="Fayl", menu=file_menu)
root.config(menu=menubar)

frame = tk.Frame(root)
frame.pack(fill="both", expand=True)

scroll = tk.Scrollbar(frame)
scroll.pack(side="right", fill="y")

text = tk.Text(frame, font=("Consolas",13), wrap="word",
               yscrollcommand=scroll.set, undo=True)
text.pack(fill="both", expand=True)
scroll.config(command=text.yview)
text.bind("<Key>", on_change)

root.bind("<Control-n>", lambda e: new_file())
root.bind("<Control-o>", lambda e: open_file())
root.bind("<Control-s>", lambda e: save_file())

root.mainloop()`,
  plain: `import tkinter as tk\nfrom tkinter import filedialog, messagebox\n\ncurrent_file = None\nmodified = False\n\ndef new_file():\n    global current_file, modified\n    if modified:\n        if not messagebox.askyesno("Ogohlantirish", "Saqlash kerakmi?"):\n            return\n    text.delete("1.0", tk.END)\n    current_file = None\n    modified = False\n    root.title("Not daftari - Yangi fayl")\n\ndef open_file():\n    global current_file, modified\n    path = filedialog.askopenfilename(filetypes=[("Matn fayllari","*.txt"),("Barchasi","*.*")])\n    if path:\n        with open(path, "r", encoding="utf-8") as f:\n            text.delete("1.0", tk.END)\n            text.insert("1.0", f.read())\n        current_file = path\n        modified = False\n        root.title(f"Not daftari - {path}")\n\ndef save_file():\n    global current_file, modified\n    if current_file:\n        with open(current_file, "w", encoding="utf-8") as f:\n            f.write(text.get("1.0", tk.END))\n        modified = False\n        root.title(f"Not daftari - {current_file}")\n    else:\n        save_as()\n\ndef save_as():\n    global current_file, modified\n    path = filedialog.asksaveasfilename(defaultextension=".txt",\n           filetypes=[("Matn fayllari","*.txt"),("Barchasi","*.*")])\n    if path:\n        current_file = path\n        save_file()\n\ndef on_change(event=None):\n    global modified\n    modified = True\n    root.title("Not daftari - * o'zgartirilgan")\n\nroot = tk.Tk()\nroot.title("Not daftari - Yangi fayl")\nroot.geometry("800x600")\n\nmenubar = tk.Menu(root)\nfile_menu = tk.Menu(menubar, tearoff=0)\nfile_menu.add_command(label="Yangi      Ctrl+N", command=new_file)\nfile_menu.add_command(label="Ochish     Ctrl+O", command=open_file)\nfile_menu.add_command(label="Saqlash    Ctrl+S", command=save_file)\nfile_menu.add_command(label="Saqlash as...",      command=save_as)\nfile_menu.add_separator()\nfile_menu.add_command(label="Chiqish",            command=root.quit)\nmenubar.add_cascade(label="Fayl", menu=file_menu)\nroot.config(menu=menubar)\n\nframe = tk.Frame(root)\nframe.pack(fill="both", expand=True)\n\nscroll = tk.Scrollbar(frame)\nscroll.pack(side="right", fill="y")\n\ntext = tk.Text(frame, font=("Consolas",13), wrap="word",\n               yscrollcommand=scroll.set, undo=True)\ntext.pack(fill="both", expand=True)\nscroll.config(command=text.yview)\ntext.bind("<Key>", on_change)\n\nroot.bind("<Control-n>", lambda e: new_file())\nroot.bind("<Control-o>", lambda e: open_file())\nroot.bind("<Control-s>", lambda e: save_file())\n\nroot.mainloop()`,
},

{
  id: 3,
  title: "Rasm chizish",
  desc: "Paint uslubidagi chizish dasturi",
  difficulty: "O'rta",
  time: "3-4 soat",
  icon: "🎨",
  topics: ["Canvas","colorchooser","bind","B1-Motion"],
  steps: ["Asboblar paneli","Rang tanlash","Chizish mantiq","Saqlash"],
  code: `import tkinter as tk
from tkinter import colorchooser, filedialog

color = "#000000"
tool = "pencil"
prev_x = prev_y = None
brush_size = 3

def choose_color():
    global color
    c = colorchooser.askcolor(title="Rang tanlash")[1]
    if c:
        color = c
        color_btn.config(bg=color)

def set_tool(t):
    global tool
    tool = t

def on_press(e):
    global prev_x, prev_y
    prev_x, prev_y = e.x, e.y

def on_drag(e):
    global prev_x, prev_y
    if tool == "pencil":
        canvas.create_line(prev_x, prev_y, e.x, e.y,
                           fill=color, width=brush_size,
                           capstyle="round", smooth=True)
        prev_x, prev_y = e.x, e.y

def on_release(e):
    global prev_x, prev_y
    x0, y0 = min(prev_x, e.x), min(prev_y, e.y)
    x1, y1 = max(prev_x, e.x), max(prev_y, e.y)
    if tool == "line":
        canvas.create_line(prev_x, prev_y, e.x, e.y,
                           fill=color, width=brush_size)
    elif tool == "rect":
        canvas.create_rectangle(x0, y0, x1, y1,
                                outline=color, width=brush_size)
    elif tool == "oval":
        canvas.create_oval(x0, y0, x1, y1,
                           outline=color, width=brush_size)

def clear_canvas():
    canvas.delete("all")

root = tk.Tk()
root.title("Rasm chizish")
root.configure(bg="#2b2b2b")

toolbar = tk.Frame(root, bg="#3c3c3c", pady=4)
toolbar.pack(fill="x")

for name, lbl in [("pencil","✏️ Qalam"),("line","📏 Chiziq"),
                  ("rect","⬜ To'rtburchak"),("oval","⭕ Oval")]:
    tk.Button(toolbar, text=lbl, font=("Arial",10),
              bg="#555", fg="white", relief="flat", padx=8,
              command=lambda t=name: set_tool(t)).pack(side="left", padx=3)

color_btn = tk.Button(toolbar, text="🎨 Rang", font=("Arial",10),
                      bg=color, fg="white", relief="flat", padx=8,
                      command=choose_color)
color_btn.pack(side="left", padx=3)

tk.Label(toolbar, text="Qalinlik:", bg="#3c3c3c",
         fg="white", font=("Arial",10)).pack(side="left", padx=(10,2))
size_scale = tk.Scale(toolbar, from_=1, to=20, orient="horizontal",
                      bg="#3c3c3c", fg="white", highlightthickness=0,
                      command=lambda v: globals().update(brush_size=int(v)))
size_scale.set(3)
size_scale.pack(side="left")

tk.Button(toolbar, text="🗑️ Tozalash", font=("Arial",10),
          bg="#e74c3c", fg="white", relief="flat", padx=8,
          command=clear_canvas).pack(side="right", padx=6)

canvas = tk.Canvas(root, bg="white", cursor="crosshair",
                   width=900, height=600)
canvas.pack(fill="both", expand=True)

canvas.bind("<ButtonPress-1>",   on_press)
canvas.bind("<B1-Motion>",       on_drag)
canvas.bind("<ButtonRelease-1>", on_release)

root.mainloop()`,
  plain: `import tkinter as tk\nfrom tkinter import colorchooser, filedialog\n\ncolor = "#000000"\ntool = "pencil"\nprev_x = prev_y = None\nbrush_size = 3\n\ndef choose_color():\n    global color\n    c = colorchooser.askcolor(title="Rang tanlash")[1]\n    if c:\n        color = c\n        color_btn.config(bg=color)\n\ndef set_tool(t):\n    global tool\n    tool = t\n\ndef on_press(e):\n    global prev_x, prev_y\n    prev_x, prev_y = e.x, e.y\n\ndef on_drag(e):\n    global prev_x, prev_y\n    if tool == "pencil":\n        canvas.create_line(prev_x, prev_y, e.x, e.y,\n                           fill=color, width=brush_size,\n                           capstyle="round", smooth=True)\n        prev_x, prev_y = e.x, e.y\n\ndef on_release(e):\n    global prev_x, prev_y\n    x0, y0 = min(prev_x, e.x), min(prev_y, e.y)\n    x1, y1 = max(prev_x, e.x), max(prev_y, e.y)\n    if tool == "line":\n        canvas.create_line(prev_x, prev_y, e.x, e.y,\n                           fill=color, width=brush_size)\n    elif tool == "rect":\n        canvas.create_rectangle(x0, y0, x1, y1,\n                                outline=color, width=brush_size)\n    elif tool == "oval":\n        canvas.create_oval(x0, y0, x1, y1,\n                           outline=color, width=brush_size)\n\ndef clear_canvas():\n    canvas.delete("all")\n\nroot = tk.Tk()\nroot.title("Rasm chizish")\nroot.configure(bg="#2b2b2b")\n\ntoolbar = tk.Frame(root, bg="#3c3c3c", pady=4)\ntoolbar.pack(fill="x")\n\nfor name, lbl in [("pencil","✏️ Qalam"),("line","📏 Chiziq"),\n                  ("rect","⬜ To\'rtburchak"),("oval","⭕ Oval")]:\n    tk.Button(toolbar, text=lbl, font=("Arial",10),\n              bg="#555", fg="white", relief="flat", padx=8,\n              command=lambda t=name: set_tool(t)).pack(side="left", padx=3)\n\ncolor_btn = tk.Button(toolbar, text="🎨 Rang", font=("Arial",10),\n                      bg=color, fg="white", relief="flat", padx=8,\n                      command=choose_color)\ncolor_btn.pack(side="left", padx=3)\n\ntk.Label(toolbar, text="Qalinlik:", bg="#3c3c3c",\n         fg="white", font=("Arial",10)).pack(side="left", padx=(10,2))\nsize_scale = tk.Scale(toolbar, from_=1, to=20, orient="horizontal",\n                      bg="#3c3c3c", fg="white", highlightthickness=0,\n                      command=lambda v: globals().update(brush_size=int(v)))\nsize_scale.set(3)\nsize_scale.pack(side="left")\n\ntk.Button(toolbar, text="🗑️ Tozalash", font=("Arial",10),\n          bg="#e74c3c", fg="white", relief="flat", padx=8,\n          command=clear_canvas).pack(side="right", padx=6)\n\ncanvas = tk.Canvas(root, bg="white", cursor="crosshair",\n                   width=900, height=600)\ncanvas.pack(fill="both", expand=True)\n\ncanvas.bind("<ButtonPress-1>",   on_press)\ncanvas.bind("<B1-Motion>",       on_drag)\ncanvas.bind("<ButtonRelease-1>", on_release)\n\nroot.mainloop()`,
},

{
  id: 4,
  title: "Raqamli soat",
  desc: "Real vaqtni ko'rsatuvchi raqamli soat",
  difficulty: "Oson",
  time: "1 soat",
  icon: "⏰",
  topics: ["Label","after","strftime","font"],
  steps: ["Oyna sozlash","Vaqt olish","Yangilash halqasi","Formatdagi ko'rinish"],
  code: `import tkinter as tk
from datetime import datetime

def update_clock():
    now = datetime.now()
    time_str  = now.strftime("%H:%M:%S")
    date_str  = now.strftime("%A, %d %B %Y")
    time_lbl.config(text=time_str)
    date_lbl.config(text=date_str)
    root.after(1000, update_clock)

root = tk.Tk()
root.title("Raqamli soat")
root.configure(bg="#0d0d0d")
root.resizable(False, False)

outer = tk.Frame(root, bg="#1a1a2e", bd=0)
outer.pack(padx=40, pady=30)

time_lbl = tk.Label(outer, font=("Courier New", 72, "bold"),
                    bg="#1a1a2e", fg="#00ff99",
                    text="00:00:00")
time_lbl.pack(pady=(20, 5))

separator = tk.Frame(outer, bg="#00ff99", height=2)
separator.pack(fill="x", padx=20)

date_lbl = tk.Label(outer, font=("Courier New", 18),
                    bg="#1a1a2e", fg="#aaaaaa",
                    text="")
date_lbl.pack(pady=(8, 20))

update_clock()
root.mainloop()`,
  plain: `import tkinter as tk\nfrom datetime import datetime\n\ndef update_clock():\n    now = datetime.now()\n    time_str  = now.strftime("%H:%M:%S")\n    date_str  = now.strftime("%A, %d %B %Y")\n    time_lbl.config(text=time_str)\n    date_lbl.config(text=date_str)\n    root.after(1000, update_clock)\n\nroot = tk.Tk()\nroot.title("Raqamli soat")\nroot.configure(bg="#0d0d0d")\nroot.resizable(False, False)\n\nouter = tk.Frame(root, bg="#1a1a2e", bd=0)\nouter.pack(padx=40, pady=30)\n\ntime_lbl = tk.Label(outer, font=("Courier New", 72, "bold"),\n                    bg="#1a1a2e", fg="#00ff99",\n                    text="00:00:00")\ntime_lbl.pack(pady=(20, 5))\n\nseparator = tk.Frame(outer, bg="#00ff99", height=2)\nseparator.pack(fill="x", padx=20)\n\ndate_lbl = tk.Label(outer, font=("Courier New", 18),\n                    bg="#1a1a2e", fg="#aaaaaa",\n                    text="")\ndate_lbl.pack(pady=(8, 20))\n\nupdate_clock()\nroot.mainloop()`,
},

{
  id: 5,
  title: "Vazifalar ro'yxati",
  desc: "JSON saqlaydigan todo-list ilovasi",
  difficulty: "O'rta",
  time: "3-4 soat",
  icon: "📋",
  topics: ["Listbox","Entry","JSON","messagebox"],
  steps: ["Interfeys","Qo'shish funksiyasi","JSON saqlash","Yuklash"],
  code: `import tkinter as tk
from tkinter import messagebox
import json, os

DATA_FILE = "tasks.json"

def load_tasks():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

def save_tasks():
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(tasks, f, ensure_ascii=False, indent=2)

def refresh_list():
    listbox.delete(0, tk.END)
    for t in tasks:
        prefix = "✅ " if t["done"] else "⬜ "
        listbox.insert(tk.END, prefix + t["text"])
        if t["done"]:
            listbox.itemconfig(tk.END, fg="#888888")

def add_task():
    text = entry.get().strip()
    if not text:
        messagebox.showwarning("Ogohlantirish", "Vazifa matni bo'sh!")
        return
    tasks.append({"text": text, "done": False})
    entry.delete(0, tk.END)
    save_tasks()
    refresh_list()

def toggle_done():
    sel = listbox.curselection()
    if not sel:
        return
    idx = sel[0]
    tasks[idx]["done"] = not tasks[idx]["done"]
    save_tasks()
    refresh_list()

def delete_task():
    sel = listbox.curselection()
    if not sel:
        return
    idx = sel[0]
    if messagebox.askyesno("O'chirish", f"'{tasks[idx]['text']}' o'chirilsinmi?"):
        tasks.pop(idx)
        save_tasks()
        refresh_list()

tasks = load_tasks()

root = tk.Tk()
root.title("📋 Vazifalar ro'yxati")
root.geometry("480x560")
root.configure(bg="#f0f4f8")

tk.Label(root, text="📋 Vazifalar ro'yxati",
         font=("Arial",18,"bold"), bg="#f0f4f8", fg="#2d3436").pack(pady=12)

frame_entry = tk.Frame(root, bg="#f0f4f8")
frame_entry.pack(padx=20, fill="x")

entry = tk.Entry(frame_entry, font=("Arial",13), relief="flat",
                 bg="white", bd=2)
entry.pack(side="left", fill="x", expand=True, ipady=6)
entry.bind("<Return>", lambda e: add_task())

tk.Button(frame_entry, text="➕ Qo'sh", font=("Arial",11,"bold"),
          bg="#6c5ce7", fg="white", relief="flat", padx=10,
          command=add_task).pack(side="left", padx=(6,0))

frame_list = tk.Frame(root, bg="#f0f4f8")
frame_list.pack(padx=20, pady=10, fill="both", expand=True)

scrollbar = tk.Scrollbar(frame_list)
scrollbar.pack(side="right", fill="y")

listbox = tk.Listbox(frame_list, font=("Arial",12), selectmode="single",
                     bg="white", relief="flat", bd=0,
                     yscrollcommand=scrollbar.set, activestyle="none",
                     selectbackground="#dfe6e9", height=16)
listbox.pack(fill="both", expand=True)
scrollbar.config(command=listbox.yview)

btn_frame = tk.Frame(root, bg="#f0f4f8")
btn_frame.pack(pady=8)

tk.Button(btn_frame, text="✅ Bajarildi", font=("Arial",11),
          bg="#00b894", fg="white", relief="flat", padx=12, pady=6,
          command=toggle_done).pack(side="left", padx=6)
tk.Button(btn_frame, text="🗑️ O'chirish", font=("Arial",11),
          bg="#d63031", fg="white", relief="flat", padx=12, pady=6,
          command=delete_task).pack(side="left", padx=6)

refresh_list()
root.mainloop()`,
  plain: `import tkinter as tk\nfrom tkinter import messagebox\nimport json, os\n\nDATA_FILE = "tasks.json"\n\ndef load_tasks():\n    if os.path.exists(DATA_FILE):\n        with open(DATA_FILE, "r", encoding="utf-8") as f:\n            return json.load(f)\n    return []\n\ndef save_tasks():\n    with open(DATA_FILE, "w", encoding="utf-8") as f:\n        json.dump(tasks, f, ensure_ascii=False, indent=2)\n\ndef refresh_list():\n    listbox.delete(0, tk.END)\n    for t in tasks:\n        prefix = "✅ " if t["done"] else "⬜ "\n        listbox.insert(tk.END, prefix + t["text"])\n        if t["done"]:\n            listbox.itemconfig(tk.END, fg="#888888")\n\ndef add_task():\n    text = entry.get().strip()\n    if not text:\n        messagebox.showwarning("Ogohlantirish", "Vazifa matni bo\'sh!")\n        return\n    tasks.append({"text": text, "done": False})\n    entry.delete(0, tk.END)\n    save_tasks()\n    refresh_list()\n\ndef toggle_done():\n    sel = listbox.curselection()\n    if not sel:\n        return\n    idx = sel[0]\n    tasks[idx]["done"] = not tasks[idx]["done"]\n    save_tasks()\n    refresh_list()\n\ndef delete_task():\n    sel = listbox.curselection()\n    if not sel:\n        return\n    idx = sel[0]\n    if messagebox.askyesno("O\'chirish", f"\\'{tasks[idx][\'text\']}\\'  o\'chirilsinmi?"):\n        tasks.pop(idx)\n        save_tasks()\n        refresh_list()\n\ntasks = load_tasks()\n\nroot = tk.Tk()\nroot.title("📋 Vazifalar ro\'yxati")\nroot.geometry("480x560")\nroot.configure(bg="#f0f4f8")\n\ntk.Label(root, text="📋 Vazifalar ro\'yxati",\n         font=("Arial",18,"bold"), bg="#f0f4f8", fg="#2d3436").pack(pady=12)\n\nframe_entry = tk.Frame(root, bg="#f0f4f8")\nframe_entry.pack(padx=20, fill="x")\n\nentry = tk.Entry(frame_entry, font=("Arial",13), relief="flat",\n                 bg="white", bd=2)\nentry.pack(side="left", fill="x", expand=True, ipady=6)\nentry.bind("<Return>", lambda e: add_task())\n\ntk.Button(frame_entry, text="➕ Qo\'sh", font=("Arial",11,"bold"),\n          bg="#6c5ce7", fg="white", relief="flat", padx=10,\n          command=add_task).pack(side="left", padx=(6,0))\n\nframe_list = tk.Frame(root, bg="#f0f4f8")\nframe_list.pack(padx=20, pady=10, fill="both", expand=True)\n\nscrollbar = tk.Scrollbar(frame_list)\nscrollbar.pack(side="right", fill="y")\n\nlistbox = tk.Listbox(frame_list, font=("Arial",12), selectmode="single",\n                     bg="white", relief="flat", bd=0,\n                     yscrollcommand=scrollbar.set, activestyle="none",\n                     selectbackground="#dfe6e9", height=16)\nlistbox.pack(fill="both", expand=True)\nscrollbar.config(command=listbox.yview)\n\nbtn_frame = tk.Frame(root, bg="#f0f4f8")\nbtn_frame.pack(pady=8)\n\ntk.Button(btn_frame, text="✅ Bajarildi", font=("Arial",11),\n          bg="#00b894", fg="white", relief="flat", padx=12, pady=6,\n          command=toggle_done).pack(side="left", padx=6)\ntk.Button(btn_frame, text="🗑️ O\'chirish", font=("Arial",11),\n          bg="#d63031", fg="white", relief="flat", padx=12, pady=6,\n          command=delete_task).pack(side="left", padx=6)\n\nrefresh_list()\nroot.mainloop()`,
},

{
  id: 6,
  title: "Ob-havo dasturi",
  desc: "wttr.in API orqali ob-havo ma'lumotlarini ko'rsatish",
  difficulty: "O'rta",
  time: "3-4 soat",
  icon: "🌡️",
  topics: ["urllib","JSON","Label","Frame","after"],
  steps: ["UI yaratish","API so'rovi","JSON parse","Yangilash"],
  code: `import tkinter as tk
from tkinter import messagebox
import urllib.request, json, threading

REFRESH_INTERVAL = 10 * 60 * 1000  # 10 daqiqa

ICONS = {"Sunny":"☀️","Clear":"🌙","Cloudy":"☁️","Overcast":"☁️",
         "Mist":"🌫️","Rain":"🌧️","Snow":"❄️","Thunder":"⛈️",
         "Fog":"🌫️","Blizzard":"🌨️","Drizzle":"🌦️","Sleet":"🌨️"}

def get_icon(desc):
    for k, v in ICONS.items():
        if k.lower() in desc.lower():
            return v
    return "🌤️"

def fetch_weather(city):
    url = f"https://wttr.in/{urllib.parse.quote(city)}?format=j1"
    with urllib.request.urlopen(url, timeout=8) as resp:
        return json.loads(resp.read())

def update_ui(data):
    cur = data["current_condition"][0]
    area = data["nearest_area"][0]
    city_name = area["areaName"][0]["value"]
    country   = area["country"][0]["value"]
    desc  = cur["weatherDesc"][0]["value"]
    temp  = cur["temp_C"]
    feels = cur["FeelsLikeC"]
    humid = cur["humidity"]
    wind  = cur["windspeedKmph"]
    icon  = get_icon(desc)

    city_lbl.config(text=f"{city_name}, {country}")
    icon_lbl.config(text=icon)
    desc_lbl.config(text=desc)
    temp_lbl.config(text=f"{temp}°C")
    feels_lbl.config(text=f"His: {feels}°C")
    humid_lbl.config(text=f"💧 Namlik: {humid}%")
    wind_lbl.config(text=f"💨 Shamol: {wind} km/h")
    status_lbl.config(text="Yangilandi ✓", fg="#00b894")

def search():
    city = city_entry.get().strip()
    if not city:
        messagebox.showwarning("Ogohlantirish", "Shahar nomini kiriting!")
        return
    status_lbl.config(text="Yuklanmoqda...", fg="#fdcb6e")
    def worker():
        try:
            import urllib.parse
            data = fetch_weather(city)
            root.after(0, update_ui, data)
        except Exception as e:
            root.after(0, lambda: status_lbl.config(
                text=f"Xato: {e}", fg="#d63031"))
    threading.Thread(target=worker, daemon=True).start()

def auto_refresh():
    search()
    root.after(REFRESH_INTERVAL, auto_refresh)

import urllib.parse  # noqa

root = tk.Tk()
root.title("🌡️ Ob-havo dasturi")
root.geometry("420x520")
root.configure(bg="#0984e3")
root.resizable(False, False)

tk.Label(root, text="🌡️ Ob-havo", font=("Arial",20,"bold"),
         bg="#0984e3", fg="white").pack(pady=(20,10))

frame_search = tk.Frame(root, bg="#0984e3")
frame_search.pack(padx=30, fill="x")
city_entry = tk.Entry(frame_search, font=("Arial",13), relief="flat",
                      bg="white", bd=0)
city_entry.pack(side="left", fill="x", expand=True, ipady=7, padx=(0,6))
city_entry.insert(0, "Toshkent")
city_entry.bind("<Return>", lambda e: search())
tk.Button(frame_search, text="🔍", font=("Arial",13), bg="#74b9ff",
          fg="white", relief="flat", command=search).pack(side="left")

card = tk.Frame(root, bg="white", bd=0)
card.pack(padx=30, pady=20, fill="both", expand=True)

city_lbl = tk.Label(card, text="---", font=("Arial",16,"bold"),
                    bg="white", fg="#2d3436")
city_lbl.pack(pady=(16,2))

icon_lbl = tk.Label(card, text="🌤️", font=("Arial",64),
                    bg="white")
icon_lbl.pack()

desc_lbl = tk.Label(card, text="---", font=("Arial",14),
                    bg="white", fg="#636e72")
desc_lbl.pack()

temp_lbl = tk.Label(card, text="--°C", font=("Arial",42,"bold"),
                    bg="white", fg="#0984e3")
temp_lbl.pack(pady=4)

for attr_name in ["feels_lbl","humid_lbl","wind_lbl"]:
    lbl = tk.Label(card, text="---", font=("Arial",12),
                   bg="white", fg="#636e72")
    lbl.pack()
    globals()[attr_name] = lbl

status_lbl = tk.Label(root, text="", font=("Arial",10),
                      bg="#0984e3", fg="white")
status_lbl.pack()

auto_refresh()
root.mainloop()`,
  plain: `import tkinter as tk\nfrom tkinter import messagebox\nimport urllib.request, json, threading\n\nREFRESH_INTERVAL = 10 * 60 * 1000\n\nICONS = {"Sunny":"☀️","Clear":"🌙","Cloudy":"☁️","Overcast":"☁️",\n         "Mist":"🌫️","Rain":"🌧️","Snow":"❄️","Thunder":"⛈️",\n         "Fog":"🌫️","Blizzard":"🌨️","Drizzle":"🌦️","Sleet":"🌨️"}\n\ndef get_icon(desc):\n    for k, v in ICONS.items():\n        if k.lower() in desc.lower():\n            return v\n    return "🌤️"\n\ndef fetch_weather(city):\n    url = f"https://wttr.in/{urllib.parse.quote(city)}?format=j1"\n    with urllib.request.urlopen(url, timeout=8) as resp:\n        return json.loads(resp.read())\n\ndef update_ui(data):\n    cur = data["current_condition"][0]\n    area = data["nearest_area"][0]\n    city_name = area["areaName"][0]["value"]\n    country   = area["country"][0]["value"]\n    desc  = cur["weatherDesc"][0]["value"]\n    temp  = cur["temp_C"]\n    feels = cur["FeelsLikeC"]\n    humid = cur["humidity"]\n    wind  = cur["windspeedKmph"]\n    icon  = get_icon(desc)\n    city_lbl.config(text=f"{city_name}, {country}")\n    icon_lbl.config(text=icon)\n    desc_lbl.config(text=desc)\n    temp_lbl.config(text=f"{temp}°C")\n    feels_lbl.config(text=f"His: {feels}°C")\n    humid_lbl.config(text=f"💧 Namlik: {humid}%")\n    wind_lbl.config(text=f"💨 Shamol: {wind} km/h")\n    status_lbl.config(text="Yangilandi ✓", fg="#00b894")\n\ndef search():\n    city = city_entry.get().strip()\n    if not city:\n        messagebox.showwarning("Ogohlantirish", "Shahar nomini kiriting!")\n        return\n    status_lbl.config(text="Yuklanmoqda...", fg="#fdcb6e")\n    def worker():\n        try:\n            import urllib.parse\n            data = fetch_weather(city)\n            root.after(0, update_ui, data)\n        except Exception as e:\n            root.after(0, lambda: status_lbl.config(text=f"Xato: {e}", fg="#d63031"))\n    threading.Thread(target=worker, daemon=True).start()\n\ndef auto_refresh():\n    search()\n    root.after(REFRESH_INTERVAL, auto_refresh)\n\nimport urllib.parse\n\nroot = tk.Tk()\nroot.title("🌡️ Ob-havo dasturi")\nroot.geometry("420x520")\nroot.configure(bg="#0984e3")\nroot.resizable(False, False)\n\ntk.Label(root, text="🌡️ Ob-havo", font=("Arial",20,"bold"),\n         bg="#0984e3", fg="white").pack(pady=(20,10))\n\nframe_search = tk.Frame(root, bg="#0984e3")\nframe_search.pack(padx=30, fill="x")\ncity_entry = tk.Entry(frame_search, font=("Arial",13), relief="flat",\n                      bg="white", bd=0)\ncity_entry.pack(side="left", fill="x", expand=True, ipady=7, padx=(0,6))\ncity_entry.insert(0, "Toshkent")\ncity_entry.bind("<Return>", lambda e: search())\ntk.Button(frame_search, text="🔍", font=("Arial",13), bg="#74b9ff",\n          fg="white", relief="flat", command=search).pack(side="left")\n\ncard = tk.Frame(root, bg="white", bd=0)\ncard.pack(padx=30, pady=20, fill="both", expand=True)\n\ncity_lbl = tk.Label(card, text="---", font=("Arial",16,"bold"),\n                    bg="white", fg="#2d3436")\ncity_lbl.pack(pady=(16,2))\n\nicon_lbl = tk.Label(card, text="🌤️", font=("Arial",64), bg="white")\nicon_lbl.pack()\n\ndesc_lbl = tk.Label(card, text="---", font=("Arial",14),\n                    bg="white", fg="#636e72")\ndesc_lbl.pack()\n\ntemp_lbl = tk.Label(card, text="--°C", font=("Arial",42,"bold"),\n                    bg="white", fg="#0984e3")\ntemp_lbl.pack(pady=4)\n\nfor attr_name in ["feels_lbl","humid_lbl","wind_lbl"]:\n    lbl = tk.Label(card, text="---", font=("Arial",12),\n                   bg="white", fg="#636e72")\n    lbl.pack()\n    globals()[attr_name] = lbl\n\nstatus_lbl = tk.Label(root, text="", font=("Arial",10),\n                      bg="#0984e3", fg="white")\nstatus_lbl.pack()\n\nauto_refresh()\nroot.mainloop()`,
},

{
  id: 7,
  title: "Xarajat hisoblagich",
  desc: "SQLite bilan xarajatlarni kuzatish dasturi",
  difficulty: "Qiyin",
  time: "5-6 soat",
  icon: "💰",
  topics: ["Treeview","SQLite","Entry","DoubleVar"],
  steps: ["Baza yaratish","Interfeys","CRUD amallar","Hisobot"],
  code: `import tkinter as tk
from tkinter import ttk, messagebox
import sqlite3
from datetime import datetime

DB = "expenses.db"

def init_db():
    con = sqlite3.connect(DB)
    con.execute("""CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT, category TEXT, description TEXT, amount REAL)""")
    con.commit(); con.close()

def load_data(filter_cat="Barchasi"):
    for row in tree.get_children():
        tree.delete(row)
    con = sqlite3.connect(DB)
    if filter_cat == "Barchasi":
        rows = con.execute("SELECT * FROM expenses ORDER BY date DESC").fetchall()
    else:
        rows = con.execute("SELECT * FROM expenses WHERE category=? ORDER BY date DESC",
                           (filter_cat,)).fetchall()
    con.close()
    total = 0
    for r in rows:
        tree.insert("", tk.END, values=r)
        total += r[4]
    total_lbl.config(text=f"Jami: {total:,.0f} so'm")

def add_expense():
    date = date_var.get().strip() or datetime.today().strftime("%Y-%m-%d")
    cat  = cat_var.get().strip()
    desc = desc_var.get().strip()
    try:
        amt = float(amt_var.get())
    except ValueError:
        messagebox.showerror("Xato", "Summa son bo'lishi kerak!"); return
    if not cat or not desc:
        messagebox.showwarning("Ogohlantirish", "Barcha maydonlarni to'ldiring!"); return
    con = sqlite3.connect(DB)
    con.execute("INSERT INTO expenses (date,category,description,amount) VALUES (?,?,?,?)",
                (date, cat, desc, amt))
    con.commit(); con.close()
    for v in [date_var, desc_var, amt_var]: v.set("")
    load_data(filter_cat_var.get())

def delete_expense():
    sel = tree.selection()
    if not sel:
        messagebox.showwarning("Ogohlantirish", "O'chirish uchun yozuv tanlang!"); return
    eid = tree.item(sel[0])["values"][0]
    if messagebox.askyesno("O'chirish", "Tanlangan xarajat o'chirilsinmi?"):
        con = sqlite3.connect(DB)
        con.execute("DELETE FROM expenses WHERE id=?", (eid,))
        con.commit(); con.close()
        load_data(filter_cat_var.get())

init_db()

root = tk.Tk()
root.title("💰 Xarajat hisoblagich")
root.geometry("800x580")
root.configure(bg="#f8f9fa")

style = ttk.Style()
style.theme_use("clam")
style.configure("Treeview", font=("Arial",11), rowheight=26)
style.configure("Treeview.Heading", font=("Arial",11,"bold"))

tk.Label(root, text="💰 Xarajat hisoblagich",
         font=("Arial",18,"bold"), bg="#f8f9fa", fg="#2d3436").pack(pady=10)

# Input frame
inp = tk.Frame(root, bg="#ffffff", bd=1, relief="solid")
inp.pack(padx=20, fill="x", pady=(0,10))

CATS = ["Oziq-ovqat","Transport","Ko'ngilochar","Sog'liqni saqlash","Ta'lim","Boshqa"]
date_var = tk.StringVar(); cat_var = tk.StringVar(value=CATS[0])
desc_var = tk.StringVar(); amt_var  = tk.StringVar()

fields = [("Sana (YYYY-MM-DD):", date_var, False),
          ("Kategoriya:",        cat_var,  True),
          ("Tavsif:",            desc_var, False),
          ("Summa (so'm):",      amt_var,  False)]

for i, (lbl, var, is_combo) in enumerate(fields):
    tk.Label(inp, text=lbl, font=("Arial",10), bg="white").grid(
        row=i//2, column=(i%2)*2, sticky="w", padx=10, pady=6)
    if is_combo:
        ttk.Combobox(inp, textvariable=var, values=CATS,
                     font=("Arial",11), width=18).grid(
            row=i//2, column=(i%2)*2+1, padx=6, pady=6, sticky="ew")
    else:
        tk.Entry(inp, textvariable=var, font=("Arial",11), width=20,
                 relief="flat", bg="#f0f0f0").grid(
            row=i//2, column=(i%2)*2+1, padx=6, pady=6, sticky="ew")

tk.Button(inp, text="➕ Qo'shish", font=("Arial",11,"bold"),
          bg="#6c5ce7", fg="white", relief="flat", padx=16, pady=6,
          command=add_expense).grid(row=2, column=0, columnspan=4, pady=8)

# Filter & tree
filter_frame = tk.Frame(root, bg="#f8f9fa")
filter_frame.pack(padx=20, fill="x")
tk.Label(filter_frame, text="Filtr:", font=("Arial",10),
         bg="#f8f9fa").pack(side="left")
filter_cat_var = tk.StringVar(value="Barchasi")
ttk.Combobox(filter_frame, textvariable=filter_cat_var,
             values=["Barchasi"]+CATS, width=16,
             font=("Arial",10)).pack(side="left", padx=6)
tk.Button(filter_frame, text="Filtrla", font=("Arial",10),
          command=lambda: load_data(filter_cat_var.get())).pack(side="left")

cols = ("ID","Sana","Kategoriya","Tavsif","Summa")
tree = ttk.Treeview(root, columns=cols, show="headings", height=12)
for c, w in zip(cols, [40,110,140,260,120]):
    tree.heading(c, text=c); tree.column(c, width=w, anchor="center")
tree.pack(padx=20, fill="both", expand=True)

bot = tk.Frame(root, bg="#f8f9fa")
bot.pack(padx=20, pady=8, fill="x")
total_lbl = tk.Label(bot, text="Jami: 0 so'm",
                     font=("Arial",13,"bold"), bg="#f8f9fa", fg="#0984e3")
total_lbl.pack(side="left")
tk.Button(bot, text="🗑️ O'chirish", font=("Arial",11),
          bg="#d63031", fg="white", relief="flat", padx=12,
          command=delete_expense).pack(side="right")

load_data()
root.mainloop()`,
  plain: `import tkinter as tk\nfrom tkinter import ttk, messagebox\nimport sqlite3\nfrom datetime import datetime\n\nDB = "expenses.db"\n\ndef init_db():\n    con = sqlite3.connect(DB)\n    con.execute("""CREATE TABLE IF NOT EXISTS expenses (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        date TEXT, category TEXT, description TEXT, amount REAL)""")\n    con.commit(); con.close()\n\ndef load_data(filter_cat="Barchasi"):\n    for row in tree.get_children():\n        tree.delete(row)\n    con = sqlite3.connect(DB)\n    if filter_cat == "Barchasi":\n        rows = con.execute("SELECT * FROM expenses ORDER BY date DESC").fetchall()\n    else:\n        rows = con.execute("SELECT * FROM expenses WHERE category=? ORDER BY date DESC",\n                           (filter_cat,)).fetchall()\n    con.close()\n    total = 0\n    for r in rows:\n        tree.insert("", tk.END, values=r)\n        total += r[4]\n    total_lbl.config(text=f"Jami: {total:,.0f} so\'m")\n\ndef add_expense():\n    date = date_var.get().strip() or datetime.today().strftime("%Y-%m-%d")\n    cat  = cat_var.get().strip()\n    desc = desc_var.get().strip()\n    try:\n        amt = float(amt_var.get())\n    except ValueError:\n        messagebox.showerror("Xato", "Summa son bo\'lishi kerak!"); return\n    if not cat or not desc:\n        messagebox.showwarning("Ogohlantirish", "Barcha maydonlarni to\'ldiring!"); return\n    con = sqlite3.connect(DB)\n    con.execute("INSERT INTO expenses (date,category,description,amount) VALUES (?,?,?,?)",\n                (date, cat, desc, amt))\n    con.commit(); con.close()\n    for v in [date_var, desc_var, amt_var]: v.set("")\n    load_data(filter_cat_var.get())\n\ndef delete_expense():\n    sel = tree.selection()\n    if not sel:\n        messagebox.showwarning("Ogohlantirish", "O\'chirish uchun yozuv tanlang!"); return\n    eid = tree.item(sel[0])["values"][0]\n    if messagebox.askyesno("O\'chirish", "Tanlangan xarajat o\'chirilsinmi?"):\n        con = sqlite3.connect(DB)\n        con.execute("DELETE FROM expenses WHERE id=?", (eid,))\n        con.commit(); con.close()\n        load_data(filter_cat_var.get())\n\ninit_db()\nroot = tk.Tk()\nroot.title("💰 Xarajat hisoblagich")\nroot.geometry("800x580")\nroot.configure(bg="#f8f9fa")\nstyle = ttk.Style()\nstyle.theme_use("clam")\nstyle.configure("Treeview", font=("Arial",11), rowheight=26)\nstyle.configure("Treeview.Heading", font=("Arial",11,"bold"))\ntk.Label(root, text="💰 Xarajat hisoblagich",\n         font=("Arial",18,"bold"), bg="#f8f9fa", fg="#2d3436").pack(pady=10)\ninp = tk.Frame(root, bg="#ffffff", bd=1, relief="solid")\ninp.pack(padx=20, fill="x", pady=(0,10))\nCATS = ["Oziq-ovqat","Transport","Ko\'ngilochar","Sog\'liqni saqlash","Ta\'lim","Boshqa"]\ndate_var = tk.StringVar(); cat_var = tk.StringVar(value=CATS[0])\ndesc_var = tk.StringVar(); amt_var  = tk.StringVar()\nfields = [("Sana (YYYY-MM-DD):", date_var, False),("Kategoriya:", cat_var, True),\n          ("Tavsif:", desc_var, False),("Summa (so\'m):", amt_var, False)]\nfor i, (lbl, var, is_combo) in enumerate(fields):\n    tk.Label(inp, text=lbl, font=("Arial",10), bg="white").grid(\n        row=i//2, column=(i%2)*2, sticky="w", padx=10, pady=6)\n    if is_combo:\n        ttk.Combobox(inp, textvariable=var, values=CATS,\n                     font=("Arial",11), width=18).grid(\n            row=i//2, column=(i%2)*2+1, padx=6, pady=6, sticky="ew")\n    else:\n        tk.Entry(inp, textvariable=var, font=("Arial",11), width=20,\n                 relief="flat", bg="#f0f0f0").grid(\n            row=i//2, column=(i%2)*2+1, padx=6, pady=6, sticky="ew")\ntk.Button(inp, text="➕ Qo\'shish", font=("Arial",11,"bold"),\n          bg="#6c5ce7", fg="white", relief="flat", padx=16, pady=6,\n          command=add_expense).grid(row=2, column=0, columnspan=4, pady=8)\nfilter_frame = tk.Frame(root, bg="#f8f9fa")\nfilter_frame.pack(padx=20, fill="x")\ntk.Label(filter_frame, text="Filtr:", font=("Arial",10), bg="#f8f9fa").pack(side="left")\nfilter_cat_var = tk.StringVar(value="Barchasi")\nttk.Combobox(filter_frame, textvariable=filter_cat_var,\n             values=["Barchasi"]+CATS, width=16,\n             font=("Arial",10)).pack(side="left", padx=6)\ntk.Button(filter_frame, text="Filtrla", font=("Arial",10),\n          command=lambda: load_data(filter_cat_var.get())).pack(side="left")\ncols = ("ID","Sana","Kategoriya","Tavsif","Summa")\ntree = ttk.Treeview(root, columns=cols, show="headings", height=12)\nfor c, w in zip(cols, [40,110,140,260,120]):\n    tree.heading(c, text=c); tree.column(c, width=w, anchor="center")\ntree.pack(padx=20, fill="both", expand=True)\nbot = tk.Frame(root, bg="#f8f9fa")\nbot.pack(padx=20, pady=8, fill="x")\ntotal_lbl = tk.Label(bot, text="Jami: 0 so\'m",\n                     font=("Arial",13,"bold"), bg="#f8f9fa", fg="#0984e3")\ntotal_lbl.pack(side="left")\ntk.Button(bot, text="🗑️ O\'chirish", font=("Arial",11),\n          bg="#d63031", fg="white", relief="flat", padx=12,\n          command=delete_expense).pack(side="right")\nload_data()\nroot.mainloop()`,
},

{
  id: 8,
  title: "Yulduz tutish o'yini",
  desc: "Tushayotgan yulduzlarni bosib ushlaydigan o'yin",
  difficulty: "O'rta",
  time: "4-5 soat",
  icon: "🎮",
  topics: ["Canvas","random","after","bind","score"],
  steps: ["Canvas sozlash","Yulduz yaratish","Harakat","Score tizimi"],
  code: `import tkinter as tk
import random

WIDTH, HEIGHT = 600, 500
STAR_SPEED_INIT = 4
STAR_INTERVAL   = 1200
MOVE_INTERVAL   = 40

score = 0
missed = 0
stars = []
game_over = False

def create_star():
    if game_over:
        return
    x = random.randint(20, WIDTH - 20)
    size = random.randint(14, 26)
    star_id = canvas.create_text(x, -20, text="⭐",
                                  font=("Arial", size), fill="#f9ca24")
    speed = STAR_SPEED_INIT + score // 10
    stars.append({"id": star_id, "speed": speed})
    root.after(STAR_INTERVAL, create_star)

def move_stars():
    global missed, game_over
    if game_over:
        return
    for s in stars[:]:
        canvas.move(s["id"], 0, s["speed"])
        _, y, _, _ = canvas.bbox(s["id"]) or (0, 0, 0, 0)
        if y and y > HEIGHT:
            canvas.delete(s["id"])
            stars.remove(s)
            missed += 1
            missed_lbl.config(text=f"❌ O'tkazilgan: {missed}")
            if missed >= 5:
                game_over = True
                canvas.create_text(WIDTH//2, HEIGHT//2,
                                   text=f"O'yin tugadi!\nNatija: {score}",
                                   font=("Arial", 28, "bold"),
                                   fill="white", justify="center")
                return
    root.after(MOVE_INTERVAL, move_stars)

def catch_star(event):
    global score
    for s in stars[:]:
        bbox = canvas.bbox(s["id"])
        if bbox and bbox[0] < event.x < bbox[2] and bbox[1] < event.y < bbox[3]:
            canvas.delete(s["id"])
            stars.remove(s)
            score += 1
            score_lbl.config(text=f"⭐ Natija: {score}")
            fx = canvas.create_text(event.x, event.y - 10,
                                    text="+1", font=("Arial",14,"bold"),
                                    fill="#6ab04c")
            root.after(400, canvas.delete, fx)
            break

def restart():
    global score, missed, stars, game_over
    score = 0; missed = 0; stars = []; game_over = False
    canvas.delete("all")
    score_lbl.config(text="⭐ Natija: 0")
    missed_lbl.config(text="❌ O'tkazilgan: 0")
    create_star()
    move_stars()

root = tk.Tk()
root.title("🎮 Yulduz tutish")
root.resizable(False, False)
root.configure(bg="#130f40")

header = tk.Frame(root, bg="#130f40")
header.pack(fill="x", padx=10, pady=6)

score_lbl = tk.Label(header, text="⭐ Natija: 0",
                     font=("Arial",14,"bold"), bg="#130f40", fg="#f9ca24")
score_lbl.pack(side="left")

missed_lbl = tk.Label(header, text="❌ O'tkazilgan: 0",
                      font=("Arial",14,"bold"), bg="#130f40", fg="#eb4d4b")
missed_lbl.pack(side="left", padx=20)

tk.Button(header, text="🔄 Qayta boshlash", font=("Arial",11),
          bg="#6c5ce7", fg="white", relief="flat", padx=10,
          command=restart).pack(side="right")

canvas = tk.Canvas(root, width=WIDTH, height=HEIGHT,
                   bg="#1e3799", highlightthickness=0)
canvas.pack()
canvas.bind("<Button-1>", catch_star)

for i in range(0, WIDTH, 60):
    canvas.create_text(random.randint(0,WIDTH), random.randint(0,HEIGHT),
                       text="·", font=("Arial",8), fill="#ffffff44")

create_star()
move_stars()
root.mainloop()`,
  plain: `import tkinter as tk\nimport random\n\nWIDTH, HEIGHT = 600, 500\nSTAR_SPEED_INIT = 4\nSTAR_INTERVAL   = 1200\nMOVE_INTERVAL   = 40\n\nscore = 0\nmissed = 0\nstars = []\ngame_over = False\n\ndef create_star():\n    if game_over:\n        return\n    x = random.randint(20, WIDTH - 20)\n    size = random.randint(14, 26)\n    star_id = canvas.create_text(x, -20, text="⭐",\n                                  font=("Arial", size), fill="#f9ca24")\n    speed = STAR_SPEED_INIT + score // 10\n    stars.append({"id": star_id, "speed": speed})\n    root.after(STAR_INTERVAL, create_star)\n\ndef move_stars():\n    global missed, game_over\n    if game_over:\n        return\n    for s in stars[:]:\n        canvas.move(s["id"], 0, s["speed"])\n        _, y, _, _ = canvas.bbox(s["id"]) or (0, 0, 0, 0)\n        if y and y > HEIGHT:\n            canvas.delete(s["id"])\n            stars.remove(s)\n            missed += 1\n            missed_lbl.config(text=f"❌ O\'tkazilgan: {missed}")\n            if missed >= 5:\n                game_over = True\n                canvas.create_text(WIDTH//2, HEIGHT//2,\n                                   text=f"O\'yin tugadi!\\nNatija: {score}",\n                                   font=("Arial", 28, "bold"),\n                                   fill="white", justify="center")\n                return\n    root.after(MOVE_INTERVAL, move_stars)\n\ndef catch_star(event):\n    global score\n    for s in stars[:]:\n        bbox = canvas.bbox(s["id"])\n        if bbox and bbox[0] < event.x < bbox[2] and bbox[1] < event.y < bbox[3]:\n            canvas.delete(s["id"])\n            stars.remove(s)\n            score += 1\n            score_lbl.config(text=f"⭐ Natija: {score}")\n            fx = canvas.create_text(event.x, event.y - 10,\n                                    text="+1", font=("Arial",14,"bold"),\n                                    fill="#6ab04c")\n            root.after(400, canvas.delete, fx)\n            break\n\ndef restart():\n    global score, missed, stars, game_over\n    score = 0; missed = 0; stars = []; game_over = False\n    canvas.delete("all")\n    score_lbl.config(text="⭐ Natija: 0")\n    missed_lbl.config(text="❌ O\'tkazilgan: 0")\n    create_star()\n    move_stars()\n\nroot = tk.Tk()\nroot.title("🎮 Yulduz tutish")\nroot.resizable(False, False)\nroot.configure(bg="#130f40")\n\nheader = tk.Frame(root, bg="#130f40")\nheader.pack(fill="x", padx=10, pady=6)\n\nscore_lbl = tk.Label(header, text="⭐ Natija: 0",\n                     font=("Arial",14,"bold"), bg="#130f40", fg="#f9ca24")\nscore_lbl.pack(side="left")\n\nmissed_lbl = tk.Label(header, text="❌ O\'tkazilgan: 0",\n                      font=("Arial",14,"bold"), bg="#130f40", fg="#eb4d4b")\nmissed_lbl.pack(side="left", padx=20)\n\ntk.Button(header, text="🔄 Qayta boshlash", font=("Arial",11),\n          bg="#6c5ce7", fg="white", relief="flat", padx=10,\n          command=restart).pack(side="right")\n\ncanvas = tk.Canvas(root, width=WIDTH, height=HEIGHT,\n                   bg="#1e3799", highlightthickness=0)\ncanvas.pack()\ncanvas.bind("<Button-1>", catch_star)\n\ncreate_star()\nmove_stars()\nroot.mainloop()`,
},

{
  id: 9,
  title: "Parol generator",
  desc: "Kuchli parollar yaratuvchi dastur",
  difficulty: "Oson",
  time: "2-3 soat",
  icon: "🔐",
  topics: ["Entry","Checkbutton","Scale","clipboard","random"],
  steps: ["Interfeys","Parametrlar","Generatsiya","Clipboard"],
  code: `import tkinter as tk
from tkinter import messagebox
import random, string

def generate():
    length = length_var.get()
    chars  = ""
    if use_upper.get(): chars += string.ascii_uppercase
    if use_lower.get(): chars += string.ascii_lowercase
    if use_digits.get(): chars += string.digits
    if use_symbols.get(): chars += string.punctuation
    if not chars:
        messagebox.showwarning("Ogohlantirish",
                               "Kamida bitta tur tanlang!"); return
    password = "".join(random.choice(chars) for _ in range(length))
    result_var.set(password)
    strength_check(password)

def copy_to_clipboard():
    pwd = result_var.get()
    if not pwd:
        messagebox.showinfo("Ma'lumot", "Avval parol yarating!"); return
    root.clipboard_clear()
    root.clipboard_append(pwd)
    root.update()
    copy_btn.config(text="✅ Nusxalandi!", bg="#00b894")
    root.after(1500, lambda: copy_btn.config(text="📋 Nusxalash", bg="#0984e3"))

def strength_check(pwd):
    score = 0
    if any(c.isupper() for c in pwd): score += 1
    if any(c.islower() for c in pwd): score += 1
    if any(c.isdigit() for c in pwd): score += 1
    if any(c in string.punctuation for c in pwd): score += 1
    if len(pwd) >= 16: score += 1
    colors = ["#d63031","#e17055","#fdcb6e","#00b894","#00cec9"]
    labels = ["Juda zaif","Zaif","O'rta","Kuchli","Juda kuchli"]
    strength_lbl.config(text=f"Kuch: {labels[score-1]}", fg=colors[score-1])

root = tk.Tk()
root.title("🔐 Parol generator")
root.geometry("440x420")
root.configure(bg="#2d3436")
root.resizable(False, False)

tk.Label(root, text="🔐 Parol Generator",
         font=("Arial",20,"bold"), bg="#2d3436", fg="#dfe6e9").pack(pady=16)

# Length
frame_len = tk.Frame(root, bg="#2d3436")
frame_len.pack(fill="x", padx=30)
length_var = tk.IntVar(value=16)
tk.Label(frame_len, text="Uzunlik:", font=("Arial",11),
         bg="#2d3436", fg="#b2bec3").pack(side="left")
length_lbl = tk.Label(frame_len, textvariable=length_var,
                      font=("Arial",11,"bold"), bg="#2d3436", fg="#74b9ff",
                      width=3)
length_lbl.pack(side="right")
tk.Scale(frame_len, from_=6, to=64, orient="horizontal",
         variable=length_var, bg="#2d3436", fg="#dfe6e9",
         highlightthickness=0, troughcolor="#636e72",
         length=240).pack(side="left", expand=True, fill="x")

# Options
opts_frame = tk.Frame(root, bg="#2d3436")
opts_frame.pack(fill="x", padx=30, pady=10)

use_upper   = tk.BooleanVar(value=True)
use_lower   = tk.BooleanVar(value=True)
use_digits  = tk.BooleanVar(value=True)
use_symbols = tk.BooleanVar(value=False)

for text, var in [("A-Z Katta harflar", use_upper),
                  ("a-z Kichik harflar", use_lower),
                  ("0-9 Raqamlar",       use_digits),
                  ("!@# Belgilar",       use_symbols)]:
    tk.Checkbutton(opts_frame, text=text, variable=var,
                   font=("Arial",11), bg="#2d3436", fg="#dfe6e9",
                   selectcolor="#636e72", activebackground="#2d3436",
                   activeforeground="white").pack(anchor="w")

# Generate button
tk.Button(root, text="🔑 Parol yaratish", font=("Arial",13,"bold"),
          bg="#6c5ce7", fg="white", relief="flat", pady=8,
          command=generate).pack(fill="x", padx=30, pady=(4,8))

# Result
result_frame = tk.Frame(root, bg="#353b48")
result_frame.pack(fill="x", padx=30)
result_var = tk.StringVar()
tk.Entry(result_frame, textvariable=result_var, font=("Consolas",14),
         bg="#353b48", fg="#00cec9", relief="flat",
         readonlybackground="#353b48", state="readonly",
         justify="center").pack(side="left", fill="x",
                                expand=True, ipady=8, padx=6)
copy_btn = tk.Button(result_frame, text="📋 Nusxalash",
                     font=("Arial",10), bg="#0984e3", fg="white",
                     relief="flat", padx=8, command=copy_to_clipboard)
copy_btn.pack(side="right", padx=4, pady=4)

strength_lbl = tk.Label(root, text="", font=("Arial",11),
                         bg="#2d3436", fg="#b2bec3")
strength_lbl.pack(pady=6)

root.mainloop()`,
  plain: `import tkinter as tk\nfrom tkinter import messagebox\nimport random, string\n\ndef generate():\n    length = length_var.get()\n    chars  = ""\n    if use_upper.get(): chars += string.ascii_uppercase\n    if use_lower.get(): chars += string.ascii_lowercase\n    if use_digits.get(): chars += string.digits\n    if use_symbols.get(): chars += string.punctuation\n    if not chars:\n        messagebox.showwarning("Ogohlantirish", "Kamida bitta tur tanlang!"); return\n    password = "".join(random.choice(chars) for _ in range(length))\n    result_var.set(password)\n    strength_check(password)\n\ndef copy_to_clipboard():\n    pwd = result_var.get()\n    if not pwd:\n        messagebox.showinfo("Ma\'lumot", "Avval parol yarating!"); return\n    root.clipboard_clear()\n    root.clipboard_append(pwd)\n    root.update()\n    copy_btn.config(text="✅ Nusxalandi!", bg="#00b894")\n    root.after(1500, lambda: copy_btn.config(text="📋 Nusxalash", bg="#0984e3"))\n\ndef strength_check(pwd):\n    score = 0\n    if any(c.isupper() for c in pwd): score += 1\n    if any(c.islower() for c in pwd): score += 1\n    if any(c.isdigit() for c in pwd): score += 1\n    if any(c in string.punctuation for c in pwd): score += 1\n    if len(pwd) >= 16: score += 1\n    colors = ["#d63031","#e17055","#fdcb6e","#00b894","#00cec9"]\n    labels = ["Juda zaif","Zaif","O\'rta","Kuchli","Juda kuchli"]\n    strength_lbl.config(text=f"Kuch: {labels[score-1]}", fg=colors[score-1])\n\nroot = tk.Tk()\nroot.title("🔐 Parol generator")\nroot.geometry("440x420")\nroot.configure(bg="#2d3436")\nroot.resizable(False, False)\ntk.Label(root, text="🔐 Parol Generator",\n         font=("Arial",20,"bold"), bg="#2d3436", fg="#dfe6e9").pack(pady=16)\nframe_len = tk.Frame(root, bg="#2d3436")\nframe_len.pack(fill="x", padx=30)\nlength_var = tk.IntVar(value=16)\ntk.Label(frame_len, text="Uzunlik:", font=("Arial",11),\n         bg="#2d3436", fg="#b2bec3").pack(side="left")\ntk.Label(frame_len, textvariable=length_var,\n         font=("Arial",11,"bold"), bg="#2d3436", fg="#74b9ff", width=3).pack(side="right")\ntk.Scale(frame_len, from_=6, to=64, orient="horizontal",\n         variable=length_var, bg="#2d3436", fg="#dfe6e9",\n         highlightthickness=0, troughcolor="#636e72",\n         length=240).pack(side="left", expand=True, fill="x")\nopts_frame = tk.Frame(root, bg="#2d3436")\nopts_frame.pack(fill="x", padx=30, pady=10)\nuse_upper   = tk.BooleanVar(value=True)\nuse_lower   = tk.BooleanVar(value=True)\nuse_digits  = tk.BooleanVar(value=True)\nuse_symbols = tk.BooleanVar(value=False)\nfor text, var in [("A-Z Katta harflar", use_upper),("a-z Kichik harflar", use_lower),\n                  ("0-9 Raqamlar", use_digits),("!@# Belgilar", use_symbols)]:\n    tk.Checkbutton(opts_frame, text=text, variable=var,\n                   font=("Arial",11), bg="#2d3436", fg="#dfe6e9",\n                   selectcolor="#636e72", activebackground="#2d3436",\n                   activeforeground="white").pack(anchor="w")\ntk.Button(root, text="🔑 Parol yaratish", font=("Arial",13,"bold"),\n          bg="#6c5ce7", fg="white", relief="flat", pady=8,\n          command=generate).pack(fill="x", padx=30, pady=(4,8))\nresult_frame = tk.Frame(root, bg="#353b48")\nresult_frame.pack(fill="x", padx=30)\nresult_var = tk.StringVar()\ntk.Entry(result_frame, textvariable=result_var, font=("Consolas",14),\n         bg="#353b48", fg="#00cec9", relief="flat",\n         readonlybackground="#353b48", state="readonly",\n         justify="center").pack(side="left", fill="x", expand=True, ipady=8, padx=6)\ncopy_btn = tk.Button(result_frame, text="📋 Nusxalash",\n                     font=("Arial",10), bg="#0984e3", fg="white",\n                     relief="flat", padx=8, command=copy_to_clipboard)\ncopy_btn.pack(side="right", padx=4, pady=4)\nstrength_lbl = tk.Label(root, text="", font=("Arial",11),\n                         bg="#2d3436", fg="#b2bec3")\nstrength_lbl.pack(pady=6)\nroot.mainloop()`,
},

{
  id: 10,
  title: "Ma'lumotlar ko'rgich",
  desc: "CSV fayllarni ko'rish, saralash va filtrlash",
  difficulty: "Qiyin",
  time: "5-6 soat",
  icon: "📊",
  topics: ["Treeview","CSV","ttk.Style","sort","filter","Entry"],
  steps: ["CSV yuklash","Treeview sozlash","Saralash","Qidirish"],
  code: `import tkinter as tk
from tkinter import ttk, filedialog, messagebox
import csv

rows_data   = []
headers     = []
sort_order  = {}

def load_csv():
    global rows_data, headers, sort_order
    path = filedialog.askopenfilename(
        filetypes=[("CSV fayllari","*.csv"),("Barchasi","*.*")])
    if not path:
        return
    with open(path, newline="", encoding="utf-8-sig") as f:
        reader = csv.reader(f)
        headers = next(reader, [])
        rows_data = list(reader)
    sort_order = {h: False for h in headers}
    setup_tree()
    apply_filter()
    file_lbl.config(text=f"📂 {path.split('/')[-1]}")

def setup_tree():
    tree["columns"] = headers
    tree["show"] = "headings"
    for col in headers:
        tree.heading(col, text=col,
                     command=lambda c=col: sort_by(c))
        max_w = max((len(str(r[headers.index(col)]))
                     for r in rows_data if len(r) > headers.index(col)),
                    default=6)
        tree.column(col, width=min(max(max_w * 9, 80), 220),
                    anchor="center")

def populate(data):
    tree.delete(*tree.get_children())
    for i, row in enumerate(data):
        tag = "even" if i % 2 == 0 else "odd"
        tree.insert("", tk.END, values=row, tags=(tag,))
    count_lbl.config(text=f"Jami: {len(data)} qator")

def apply_filter(*args):
    query = search_var.get().lower()
    if not query:
        populate(rows_data)
    else:
        filtered = [r for r in rows_data
                    if any(query in str(cell).lower() for cell in r)]
        populate(filtered)

def sort_by(col):
    idx = headers.index(col)
    reverse = sort_order.get(col, False)
    try:
        sorted_data = sorted(rows_data,
                             key=lambda r: float(r[idx]) if idx < len(r) else 0,
                             reverse=reverse)
    except (ValueError, IndexError):
        sorted_data = sorted(rows_data,
                             key=lambda r: r[idx].lower() if idx < len(r) else "",
                             reverse=reverse)
    sort_order[col] = not reverse
    arrow = " ▲" if not reverse else " ▼"
    for h in headers:
        tree.heading(h, text=h + (arrow if h == col else ""))
    populate(sorted_data)

def export_csv():
    if not headers:
        messagebox.showinfo("Ma'lumot", "Avval CSV fayl yuklang!"); return
    path = filedialog.asksaveasfilename(defaultextension=".csv",
           filetypes=[("CSV","*.csv")])
    if path:
        visible = [tree.item(i)["values"] for i in tree.get_children()]
        with open(path, "w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            w.writerow(headers)
            w.writerows(visible)
        messagebox.showinfo("Muvaffaqiyat", f"Saqlandi: {path}")

root = tk.Tk()
root.title("📊 Ma'lumotlar ko'rgich")
root.geometry("960x600")
root.configure(bg="#f5f6fa")

style = ttk.Style()
style.theme_use("clam")
style.configure("Treeview", font=("Consolas",11),
                rowheight=24, background="#ffffff",
                fieldbackground="#ffffff")
style.configure("Treeview.Heading", font=("Arial",11,"bold"),
                background="#dfe6e9", foreground="#2d3436")
style.map("Treeview", background=[("selected","#74b9ff")])
style.configure("Treeview", background="#ffffff")

# Top bar
top = tk.Frame(root, bg="#2d3436", pady=6)
top.pack(fill="x")
tk.Label(top, text="📊 Ma'lumotlar Ko'rgich",
         font=("Arial",16,"bold"), bg="#2d3436", fg="white").pack(side="left", padx=14)
tk.Button(top, text="📂 CSV Yuklash", font=("Arial",11),
          bg="#6c5ce7", fg="white", relief="flat", padx=10,
          command=load_csv).pack(side="left", padx=6)
tk.Button(top, text="💾 Eksport", font=("Arial",11),
          bg="#00b894", fg="white", relief="flat", padx=10,
          command=export_csv).pack(side="left", padx=6)

# Search
search_frame = tk.Frame(root, bg="#f5f6fa")
search_frame.pack(fill="x", padx=14, pady=6)
tk.Label(search_frame, text="🔍 Qidirish:", font=("Arial",11),
         bg="#f5f6fa").pack(side="left")
search_var = tk.StringVar()
search_var.trace_add("write", apply_filter)
tk.Entry(search_frame, textvariable=search_var, font=("Arial",12),
         relief="flat", bg="white", bd=2, width=30).pack(
    side="left", padx=6, ipady=4)
file_lbl = tk.Label(search_frame, text="Fayl yuklanmagan",
                    font=("Arial",10), bg="#f5f6fa", fg="#636e72")
file_lbl.pack(side="left", padx=16)
count_lbl = tk.Label(search_frame, text="",
                     font=("Arial",10,"bold"), bg="#f5f6fa", fg="#0984e3")
count_lbl.pack(side="right", padx=10)

# Tree with scrollbars
tree_frame = tk.Frame(root)
tree_frame.pack(fill="both", expand=True, padx=14, pady=(0,10))

vsb = ttk.Scrollbar(tree_frame, orient="vertical")
hsb = ttk.Scrollbar(tree_frame, orient="horizontal")
vsb.pack(side="right", fill="y")
hsb.pack(side="bottom", fill="x")

tree = ttk.Treeview(tree_frame, yscrollcommand=vsb.set,
                    xscrollcommand=hsb.set)
tree.pack(fill="both", expand=True)
vsb.config(command=tree.yview)
hsb.config(command=tree.xview)

tree.tag_configure("even", background="#ffffff")
tree.tag_configure("odd",  background="#f0f4f8")

root.mainloop()`,
  plain: `import tkinter as tk\nfrom tkinter import ttk, filedialog, messagebox\nimport csv\n\nrows_data   = []\nheaders     = []\nsort_order  = {}\n\ndef load_csv():\n    global rows_data, headers, sort_order\n    path = filedialog.askopenfilename(\n        filetypes=[("CSV fayllari","*.csv"),("Barchasi","*.*")])\n    if not path:\n        return\n    with open(path, newline="", encoding="utf-8-sig") as f:\n        reader = csv.reader(f)\n        headers = next(reader, [])\n        rows_data = list(reader)\n    sort_order = {h: False for h in headers}\n    setup_tree()\n    apply_filter()\n    file_lbl.config(text=f"📂 {path.split(\'/\')[-1]}")\n\ndef setup_tree():\n    tree["columns"] = headers\n    tree["show"] = "headings"\n    for col in headers:\n        tree.heading(col, text=col, command=lambda c=col: sort_by(c))\n        max_w = max((len(str(r[headers.index(col)]))\n                     for r in rows_data if len(r) > headers.index(col)), default=6)\n        tree.column(col, width=min(max(max_w * 9, 80), 220), anchor="center")\n\ndef populate(data):\n    tree.delete(*tree.get_children())\n    for i, row in enumerate(data):\n        tag = "even" if i % 2 == 0 else "odd"\n        tree.insert("", tk.END, values=row, tags=(tag,))\n    count_lbl.config(text=f"Jami: {len(data)} qator")\n\ndef apply_filter(*args):\n    query = search_var.get().lower()\n    if not query:\n        populate(rows_data)\n    else:\n        filtered = [r for r in rows_data if any(query in str(cell).lower() for cell in r)]\n        populate(filtered)\n\ndef sort_by(col):\n    idx = headers.index(col)\n    reverse = sort_order.get(col, False)\n    try:\n        sorted_data = sorted(rows_data,\n                             key=lambda r: float(r[idx]) if idx < len(r) else 0,\n                             reverse=reverse)\n    except (ValueError, IndexError):\n        sorted_data = sorted(rows_data,\n                             key=lambda r: r[idx].lower() if idx < len(r) else "",\n                             reverse=reverse)\n    sort_order[col] = not reverse\n    arrow = " ▲" if not reverse else " ▼"\n    for h in headers:\n        tree.heading(h, text=h + (arrow if h == col else ""))\n    populate(sorted_data)\n\ndef export_csv():\n    if not headers:\n        messagebox.showinfo("Ma\'lumot", "Avval CSV fayl yuklang!"); return\n    path = filedialog.asksaveasfilename(defaultextension=".csv",\n           filetypes=[("CSV","*.csv")])\n    if path:\n        visible = [tree.item(i)["values"] for i in tree.get_children()]\n        with open(path, "w", newline="", encoding="utf-8") as f:\n            w = csv.writer(f)\n            w.writerow(headers)\n            w.writerows(visible)\n        messagebox.showinfo("Muvaffaqiyat", f"Saqlandi: {path}")\n\nroot = tk.Tk()\nroot.title("📊 Ma\'lumotlar ko\'rgich")\nroot.geometry("960x600")\nroot.configure(bg="#f5f6fa")\nstyle = ttk.Style()\nstyle.theme_use("clam")\nstyle.configure("Treeview", font=("Consolas",11), rowheight=24)\nstyle.configure("Treeview.Heading", font=("Arial",11,"bold"),\n                background="#dfe6e9", foreground="#2d3436")\ntop = tk.Frame(root, bg="#2d3436", pady=6)\ntop.pack(fill="x")\ntk.Label(top, text="📊 Ma\'lumotlar Ko\'rgich",\n         font=("Arial",16,"bold"), bg="#2d3436", fg="white").pack(side="left", padx=14)\ntk.Button(top, text="📂 CSV Yuklash", font=("Arial",11),\n          bg="#6c5ce7", fg="white", relief="flat", padx=10,\n          command=load_csv).pack(side="left", padx=6)\ntk.Button(top, text="💾 Eksport", font=("Arial",11),\n          bg="#00b894", fg="white", relief="flat", padx=10,\n          command=export_csv).pack(side="left", padx=6)\nsearch_frame = tk.Frame(root, bg="#f5f6fa")\nsearch_frame.pack(fill="x", padx=14, pady=6)\ntk.Label(search_frame, text="🔍 Qidirish:", font=("Arial",11), bg="#f5f6fa").pack(side="left")\nsearch_var = tk.StringVar()\nsearch_var.trace_add("write", apply_filter)\ntk.Entry(search_frame, textvariable=search_var, font=("Arial",12),\n         relief="flat", bg="white", bd=2, width=30).pack(side="left", padx=6, ipady=4)\nfile_lbl = tk.Label(search_frame, text="Fayl yuklanmagan",\n                    font=("Arial",10), bg="#f5f6fa", fg="#636e72")\nfile_lbl.pack(side="left", padx=16)\ncount_lbl = tk.Label(search_frame, text="",\n                     font=("Arial",10,"bold"), bg="#f5f6fa", fg="#0984e3")\ncount_lbl.pack(side="right", padx=10)\ntree_frame = tk.Frame(root)\ntree_frame.pack(fill="both", expand=True, padx=14, pady=(0,10))\nvsb = ttk.Scrollbar(tree_frame, orient="vertical")\nhsb = ttk.Scrollbar(tree_frame, orient="horizontal")\nvsb.pack(side="right", fill="y")\nhsb.pack(side="bottom", fill="x")\ntree = ttk.Treeview(tree_frame, yscrollcommand=vsb.set, xscrollcommand=hsb.set)\ntree.pack(fill="both", expand=True)\nvsb.config(command=tree.yview)\nhsb.config(command=tree.xview)\ntree.tag_configure("even", background="#ffffff")\ntree.tag_configure("odd",  background="#f0f4f8")\nroot.mainloop()`,
},
];
