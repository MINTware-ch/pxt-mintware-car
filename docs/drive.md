# drive

Drive the vehicle. **Speed** moves it forward or backward, **direction** steers it. With speed 0 the vehicle turns on the spot. When driving backward the steering is inverted, like in a car.

```sig
mintwareCar.drive(500, 0)
```

## Parameters

* **speed**: forward (positive) or backward (negative), from -1023 to 1023 (type: number)
* **direction**: right (positive) or left (negative), from -1023 to 1023 (type: number)

## Details

The two servos are mounted mirrored. The extension takes care of this: for straight driving one servo turns left and the other turns right. If the sum of speed and direction is larger than 1023, both wheels are scaled down so that the steering ratio stays the same.

## Example

Drive forward for one second, turn on the spot for half a second, then stop.

```blocks
mintwareCar.drive(500, 0)
basic.pause(1000)
mintwareCar.drive(0, 400)
basic.pause(500)
mintwareCar.stop()
```

## See also

**stop**, **set motor pins**, **reverse motors**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
