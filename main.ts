basic.forever(function () {
    basic.showIcon(IconNames.House)
    basic.showLeds(`
        . . . . .
        . . . . .
        . # # # .
        . # . # .
        . . . . .
        `)
    music.play(music.tonePlayable(700, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
})
