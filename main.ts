let Game_Started = false
basic.forever(function () {
    Game_Started = false
    basic.pause(randint(1000, 5000))
    Game_Started = true
    basic.showIcon(IconNames.Heart)
    while (Game_Started) {
        if (input.pinIsPressed(TouchPin.P1)) {
            basic.showString("A")
            Game_Started = false
        } else {
            if (input.pinIsPressed(TouchPin.P2)) {
                basic.showString("B")
                Game_Started = false
            }
        }
    }
    basic.pause(3000)
    basic.clearScreen()
})
