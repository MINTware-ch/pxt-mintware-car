# stop

Stop both motors.

```sig
mintwareCar.stop()
```

## Details

The servo signal is switched off completely, so uncalibrated 360° servos do not creep.

## Example

Drive forward for two seconds and stop.

```blocks
mintwareCar.drive(500, 0)
basic.pause(2000)
mintwareCar.stop()
```

## See also

**drive**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
