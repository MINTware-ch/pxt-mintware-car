# car radio group

Set the radio group and the transmit power (7). Remote control and vehicle need the same group.

```sig
mintwareCar.setRadioGroup(10)
```

## Parameters

* **group**: radio group from 0 to 255, default 10 (type: number)

## Details

Use a different group for each vehicle when several vehicles are driving in the same room.

## Example

Use radio group 10.

```blocks
mintwareCar.setRadioGroup(10)
```

## See also

**follow remote control**, **send speed direction**

```package
mintware-car=github:MINTware-ch/pxt-mintware-car
```
