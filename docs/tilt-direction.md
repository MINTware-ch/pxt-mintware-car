# tilt direction

Direction from the tilt of the micro:bit: tilt right gives a positive value, tilt left a negative value.

```sig
mintwareCar.tiltDirection()
```

## Returns

* number from -1023 to 1023

## Details

Small tilts around the flat position are ignored (dead zone).

## Example

Show the direction value on the display.

```blocks
basic.forever(function () {
    basic.showNumber(mintwareCar.tiltDirection())
})
```

## See also

**tilt speed**, **send speed direction**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
