# right wheel for speed direction

Calculate the right wheel value for a speed and a direction, without driving.

```sig
mintwareCar.rightWheelFor(500, 200)
```

## Parameters

* **speed**: from -1023 to 1023 (type: number)
* **direction**: from -1023 to 1023 (type: number)

## Returns

* number from -1023 to 1023

## Details

Uses the same mixing as **drive**. Use it on the remote control to show what the vehicle will do.

## Example

Show the right wheel value that results from the tilt of the micro:bit.

```blocks
basic.forever(function () {
    basic.showNumber(mintwareCar.rightWheelFor(mintwareCar.tiltSpeed(), mintwareCar.tiltDirection()))
})
```

## See also

**left wheel for speed direction**, **right wheel**, **send speed direction**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
