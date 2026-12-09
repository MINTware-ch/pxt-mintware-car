# send speed direction

Send speed and direction to the vehicle by radio.

```sig
mintwareCar.sendControl(500, 0)
```

## Parameters

* **speed**: from -1023 to 1023 (type: number)
* **direction**: from -1023 to 1023 (type: number)

## Details

The vehicle needs the block **follow remote control** and the same radio group. Send the values regularly, for example every 50 ms, because the vehicle stops when nothing arrives for half a second.

## Example

Remote control program: steer the vehicle by tilting the micro:bit.

```blocks
mintwareCar.setRadioGroup(10)
basic.forever(function () {
    mintwareCar.sendControl(mintwareCar.tiltSpeed(), mintwareCar.tiltDirection())
    basic.pause(50)
})
```

## See also

**tilt speed**, **tilt direction**, **follow remote control**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
