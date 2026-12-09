# tilt speed

Speed from the tilt of the micro:bit: tilt forward gives a positive value, tilt backward a negative value.

```sig
mintwareCar.tiltSpeed()
```

## Returns

* number from -1023 to 1023

## Details

Small tilts around the flat position are ignored (dead zone), so the vehicle stands still when you hold the micro:bit flat.

## Example

Show the speed value on the display.

```blocks
basic.forever(function () {
    basic.showNumber(mintwareCar.tiltSpeed())
})
```

## See also

**tilt direction**, **send speed direction**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
