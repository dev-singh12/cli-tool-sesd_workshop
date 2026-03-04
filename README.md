# 🚀 MyCLI – Node.js CLI Tool

A simple **Command Line Interface (CLI)** tool built using **Node.js, TypeScript, Commander.js, and Axios**.
This project demonstrates how to build custom CLI commands, integrate external APIs, and structure a CLI application.

---

# 📌 Features

* Built using **Node.js + TypeScript**
* Uses **Commander.js** to define CLI commands
* Implements **Object-Oriented Programming (OOP)** with a Calculator class
* Integrates **3 external APIs**
* Provides **11 custom commands**

---

# ⚙️ Installation

Clone the repository

```
git clone https://github.com/<your-username>/sesd_workshop2.git
cd sesd_workshop2
```

Install dependencies

```
npm install
```

Compile TypeScript

```
npx tsc
```

Link CLI globally

```
npm link
```

Now the CLI command can be used anywhere:

```
mycli
```

---

# 🧪 Usage

Run commands using:

```
mycli <command>
```

Example

```
mycli greet Dev
```

---

# 📜 Available Commands

## Greeting

```
mycli greet <name>
```

Example

```
mycli greet Dev
```

Output

```
Hello Dev
```

---

# 🧮 Calculator Commands

Add numbers

```
mycli add 5 7
```

Subtract numbers

```
mycli subtract 10 3
```

Multiply numbers

```
mycli multiply 4 6
```

Divide numbers

```
mycli divide 10 2
```

---

# 📁 File Information

Get details about a file

```
mycli fileinfo package.json
```

Displays:

* File size
* Creation time
* Last modified time

---

# 🌐 API Commands

## Random Quote

```
mycli quote
```

Returns a random quote using an external API.

---

## GitHub User Info

```
mycli github <username>
```

Example

```
mycli github torvalds
```

Displays

* Name
* Public repositories
* Followers

---

## Weather Information

```
mycli weather <city>
```

Example

```
mycli weather Pune
```

Displays the current temperature of the city.

---

# 🔧 Utility Commands

Generate random number

```
mycli random
```

Show current system time

```
mycli time
```

---

# 🌍 APIs Used

This CLI integrates the following APIs:

* Quote API → https://dummyjson.com
* GitHub API → https://api.github.com
* Weather API → https://open-meteo.com

---

# 📂 Project Structure

```
sesd_workshop2
│
├── cli.ts
├── dist
│   └── cli.js
├── package.json
├── tsconfig.json
└── README.md
```

---

# 🎬 CLI Demo

Example commands:

```
mycli greet Dev
```

```
Hello Dev
```

```
mycli weather Pune
```

```
Pune Temperature: 30 °C
```

```
mycli quote
```

```
If you tell the truth, you don't have to remember anything. — Mark Twain
```

---

# 🛠 Tech Stack

* Node.js
* TypeScript
* Commander.js
* Axios

---

# 👨‍💻 Author

Dev Kumar Singh

---

# 📌 Workshop Submission

This project was created as part of the **SESD CLI Workshop Activity** to demonstrate building custom CLI tools with Node.js and TypeScript.
