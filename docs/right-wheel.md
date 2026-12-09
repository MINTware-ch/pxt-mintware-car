# right wheel

Value of the right wheel from the last **drive** command: positive = forward, negative = backward, from -1023 to 1023. It is 0 after **stop car**.

```sig
mintwareCar.rightWheel()
```

## Returns

* number from -1023 to 1023

## Details

Use it to show on the display what the vehicle is doing, also in the simulator. The value is the commanded wheel speed before **reverse motors** is applied.

## Example

Drive a curve and show the value of the right wheel.

```blocks
mintwareCar.drive(500, 300)
basic.showNumber(mintwareCar.rightWheel())
```

## See also

**left wheel**, **drive**, **right wheel for speed direction**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
