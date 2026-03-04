#!/usr/bin/env node
// shebang operator..
const { Command } = require("commander");
const axios = require("axios");
const fs = require("fs");
const program = new Command();
// calculator class
class Calculator {
    add(a, b) {
        return a + b;
    }
    subtract(a, b) {
        return a - b;
    }
    multiply(a, b) {
        return a * b;
    }
    divide(a, b) {
        if (b === 0) {
            return "Cannot divide by zero";
        }
        return a / b;
    }
}
const calc = new Calculator();
program
    .command("greet <name>")
    .description("Greets a person")
    .action((name) => {
    console.log(`Hello ${name}`);
});
program
    .command("add <n1> <n2>")
    .description("Adds two numbers")
    .action((n1, n2) => {
    console.log(calc.add(Number(n1), Number(n2)));
});
program
    .command("subtract <n1> <n2>")
    .description("Subtract two numbers")
    .action((n1, n2) => {
    console.log(calc.subtract(Number(n1), Number(n2)));
});
program
    .command("multiply <n1> <n2>")
    .description("Multiply two numbers")
    .action((n1, n2) => {
    console.log(calc.multiply(Number(n1), Number(n2)));
});
program
    .command("divide <n1> <n2>")
    .description("Divide two numbers")
    .action((n1, n2) => {
    console.log(calc.divide(Number(n1), Number(n2)));
});
program
    .command("fileinfo <file>")
    .description("Get file information")
    .action((file) => {
    try {
        const stats = fs.statSync(file);
        console.log("Size:", stats.size);
        console.log("Created:", stats.birthtime);
        console.log("Modified:", stats.mtime);
    }
    catch (err) {
        console.log("File not found");
    }
});
// random quote api
program
    .command("quote")
    .description("Get a random quote")
    .action(async () => {
    try {
        const res = await axios.get("https://dummyjson.com/quotes/random");
        console.log(res.data.quote + " — " + res.data.author);
    }
    catch (err) {
        console.log("Error fetching quote");
    }
});
// github user api 
program
    .command("github <username>")
    .description("Get GitHub user info")
    .action(async (username) => {
    try {
        const res = await axios.get(`https://api.github.com/users/${username}`, {
            headers: {
                "User-Agent": "node-cli"
            }
        });
        console.log("Name:", res.data.name);
        console.log("Repos:", res.data.public_repos);
        console.log("Followers:", res.data.followers);
    }
    catch (err) {
        console.log("GitHub API limit exceeded or user not found");
    }
});
// random user api
program
    .command("user <name>")
    .description("Get random user info")
    .action(async (name) => {
    try {
        const res = await axios.get(`https://api.agify.io/?name=${name}`);
        console.log("Name:", res.data.name);
        console.log("Predicted Age:", res.data.age);
        console.log("Count:", res.data.count);
    }
    catch (err) {
        console.log("Error fetching user data");
    }
});
// weather api
program
    .command("weather <city>")
    .description("Get weather of a city")
    .action(async (city) => {
    try {
        const geo = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
        if (!geo.data.results) {
            console.log("City not found");
            return;
        }
        const lat = geo.data.results[0].latitude;
        const lon = geo.data.results[0].longitude;
        const weather = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`);
        console.log(`${city} Temperature:`, weather.data.current.temperature_2m, "°C");
    }
    catch (err) {
        console.log("Error fetching weather");
    }
});
program
    .command("random")
    .description("Generate random number")
    .action(() => {
    console.log(Math.floor(Math.random() * 100));
});
program
    .command("time")
    .description("Show current time")
    .action(() => {
    console.log(new Date().toLocaleTimeString());
});
program.parse();
