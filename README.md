Project Title
MathBot

Project Overview
MathBot is a simple JavaScript console program that teaches the basics of the Math object.

The bot introduces itself and explains different Math methods step by step. It shows how to generate random numbers, how to round numbers, and how to find the maximum and minimum values in a set of numbers.

The program prints each concept in the console like a small lesson, making it easy to follow and understand.

Project Objectives
• Understand how the Math.random() method works
• Learn how to generate random numbers within a range
• Learn how to generate random integers
• Understand how Math.floor() rounds numbers down
• Understand how Math.ceil() rounds numbers up
• Understand how Math.round() rounds to the nearest number
• Learn how to use Math.max() and Math.min()
• Practice writing structured JavaScript programs

How the Program Works

The program starts by introducing MathBot and explaining the purpose of the lesson.

It then demonstrates how Math.random() works by generating a number between 0 and 1.

Next, it shows how to generate a random number between two values using a formula.

The program explains rounding methods using examples:
• Math.floor() to round down
• Math.ceil() to round up
• Math.round() to round to the nearest number

It then demonstrates how to generate a random integer within a range.

Finally, it shows how to find the highest and lowest values using Math.max() and Math.min().

Technologies Used
• JavaScript
• Math object methods
• Console output

Key Concepts Demonstrated
Random Numbers
Math.random() generates a number between 0 and 1.

Random Range
Math.random() * (max - min) + min generates a number between two values.

Random Integer
Math.floor(Math.random() * (max - min) + min) generates a whole number within a range.

Rounding Methods
• Math.floor() removes the decimal part
• Math.ceil() pushes the number up
• Math.round() rounds to the nearest whole number

Finding Max and Min
• Math.max() returns the highest value
• Math.min() returns the lowest value

Project Structure
mathbot
│
├── mathBot.js
└── README.md

How to Run the Project

Step 1
Download or clone the repository.

Step 2
Open the file in your code editor.

Step 3
Run the file using Node.js or your browser console.

Example
node mathBot.js

Sample Output
Hi there! My name is MathBot
Random number between 0 and 1
Random number between 1 and 100
Rounded numbers using floor, ceil, and round
Maximum and minimum values from a list

What I Learned
• How random numbers work in JavaScript
• How to control number ranges
• How rounding methods behave differently
• How to find max and min values in a list
• How to explain logic step by step using code

Future Improvements
• Add user input for custom number ranges
• Turn the bot into an interactive CLI tool
• Build a simple web interface for the bot
• Add more Math methods like Math.pow() and Math.sqrt()

Author
Bless Kojo Dandzo
Software Engineering Student
Building projects as part of my #100DaysOfCode journey
