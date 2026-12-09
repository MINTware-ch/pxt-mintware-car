# MintWare Car for micro:bit

Drive a vehicle with two 360° servos using just two values, and steer it with a second micro:bit over radio.

* **speed**: -1023 (full backward) … 0 (stop) … 1023 (full forward)
* **direction**: -1023 (left) … 0 (straight) … 1023 (right)
* With speed 0, direction turns the vehicle on the spot.

The two servos are mounted mirrored (one turns left while the other turns right to drive straight). The extension handles this. Default pins: left motor **P1**, right motor **P0**.

> Servos and motors need their own power supply (battery pack), not the micro:bit pin power.

## Vehicle

```blocks
mintwareCar.setRadioGroup(10)
mintwareCar.followRemote()
```

```blocks
mintwareCar.drive(500, 0)
basic.pause(1000)
mintwareCar.drive(0, 400)
basic.pause(500)
mintwareCar.stop()
```

* `drive speed direction` drives the vehicle. If the sum of both wheel values exceeds the limit, the ratio is kept.
* `stop car` switches both servo signals off, so uncalibrated servos do not creep.
* `set motor pins left right` changes the pins (P0, P1, P2, P8, P12–P16).
* `reverse motors` swaps forward and backward if the car drives the wrong way.
* `left wheel` / `right wheel` report the wheel values of the last `drive` (-1023…1023, 0 after `stop car`). Handy for showing on the display what the vehicle does, also in the simulator.
* `follow remote control` drives with the values received by radio. The car stops by itself if nothing arrives for 0.5 s.

## Remote control

```blocks
mintwareCar.setRadioGroup(10)
basic.forever(function () {
    mintwareCar.sendControl(mintwareCar.tiltSpeed(), mintwareCar.tiltDirection())
    basic.pause(50)
})
```

* `car radio group` sets the group (same on both micro:bits) and the transmit power.
* `send speed direction` sends both values.
* `left wheel for speed direction` / `right wheel for speed direction` calculate the wheel values without driving, so the remote control can show them too.
* `tilt speed` / `tilt direction` turn the tilt of the micro:bit into -1023…1023, with a small dead zone around the flat position.

## Use as extension

Open https://makecode.microbit.org, create a project, choose **Extensions**, paste the URL of this repository and import it.

## License

MIT

#### Metadata (used for search, rendering)

* for PXT/microbit
<script src="https://makecode.com/gh-pages-embed.js"></script>
<script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>
