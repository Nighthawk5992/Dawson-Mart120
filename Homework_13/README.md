# Homework_13

For my final i wanted to do something a bit easier then pacman but still an older game style so i decided on a simple game of chicken. to do this i made "cars" squares and also made them differnt colors based on the direction they are moving. then i added rectangles for the roads and made the player be a yellow circle.
    For the movement of the player i was having a hard time getting key pressed to be as slow as i was wanting so i decided to use keyisdown as it allowed for better control of the player as well as letting me make the speed of player half of the max speed of the cars.
    whenever the player runs into one of the cars the checkCollision picks up on it and using the players y determins what lane its in and if the players X overlaps that of the cars it then resets the player to the start point and then the function repeats on all lanes so none are left useless.
     For the cars i had to set up individual variables that way i would be able to randomize all the speeds from a range of 1-6. i had 5 cars so the variables were labeled car1-car5
    then i had to do the same with the speed variables so they would be able to be put at random speeds as well.when the cars wrap from one side to the other it randomizes the speed again making the cars go a differnt speed then before.

        

## Getting Started

Open `index.html` in your web browser and start editing `sketch.js`.

## Running Locally

For projects with media files, use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using VS Code Live Server extension
# Right-click index.html -> "Open with Live Server"
```

## Resources

- [p5.js 2.0](https://beta.p5js.org/)
- [p5.js Reference](https://p5js.org/reference/)
