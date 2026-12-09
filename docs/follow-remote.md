# follow remote control

Let the vehicle follow the remote control: it drives with the speed and direction it receives by radio.

```sig
mintwareCar.followRemote()
```

## Details

Call this block once at the start, after setting the radio group. The vehicle stops by itself when nothing arrives for half a second, for example when the remote control is switched off or out of range.

## Example

Vehicle program: set the radio group and follow the remote control.

```blocks
mintwareCar.setRadioGroup(10)
mintwareCar.followRemote()
```

## See also

**car radio group**, **send speed direction**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
