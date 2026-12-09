# reverse motors

Swap the driving sense of both motors. Use it when the vehicle drives backward although you send a positive speed.

```sig
mintwareCar.reverseMotors(true)
```

## Parameters

* **reverse**: **true** swaps forward and backward, **false** is the normal sense (type: boolean)

## Details

The block turns both motors at once. There is no setting for a single motor.

## Example

Drive forward with swapped motor sense.

```blocks
mintwareCar.reverseMotors(true)
mintwareCar.drive(500, 0)
```

## See also

**set motor pins**, **drive**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
