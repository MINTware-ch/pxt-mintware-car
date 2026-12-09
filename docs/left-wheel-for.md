# left wheel for speed direction

Calculate the left wheel value for a speed and a direction, without driving.

```sig
mintwareCar.leftWheelFor(500, 200)
```

## Parameters

* **speed**: from -1023 to 1023 (type: number)
* **direction**: from -1023 to 1023 (type: number)

## Returns

* number from -1023 to 1023

## Details

Uses the same mixing as **drive**. Use it on the remote control to show what the vehicle will do.

## Example

Show the left wheel value that results from the tilt of the micro:bit.

```blocks
basic.forever(function () {
    basic.showNumber(mintwareCar.leftWheelFor(mintwareCar.tiltSpeed(), mintwareCar.tiltDirection()))
})
```

## See also

**right wheel for speed direction**, **left wheel**, **send speed direction**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
