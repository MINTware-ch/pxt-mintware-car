# set motor pins

Choose the pins of the left and the right motor. Default: left **P1**, right **P0**.

```sig
mintwareCar.setPins(MintCarPin.P1, MintCarPin.P0)
```

## Parameters

* **left**: pin of the left motor (type: MintCarPin)
* **right**: pin of the right motor (type: MintCarPin)

## Details

Allowed pins: P0, P1, P2, P8, P12, P13, P14, P15, P16. Call this block once at the start, before the vehicle drives. It applies to **drive**, **stop** and **follow remote control**.

## Example

Use P13 for the left and P14 for the right motor.

```blocks
mintwareCar.setPins(MintCarPin.P13, MintCarPin.P14)
mintwareCar.drive(400, 0)
```

## See also

**drive**, **reverse motors**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
