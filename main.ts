/**
 * MintWare Car pins. Only pins without conflicts are offered.
 */
enum MintCarPin {
    //% block="P0"
    P0,
    //% block="P1"
    P1,
    //% block="P2"
    P2,
    //% block="P8"
    P8,
    //% block="P12"
    P12,
    //% block="P13"
    P13,
    //% block="P14"
    P14,
    //% block="P15"
    P15,
    //% block="P16"
    P16
}

/**
 * Drive a vehicle with two 360° servos using speed and direction,
 * and control it by radio with a second micro:bit.
 */
//% color="#1A8A87" icon="" block="MintWare Car"
//% groups='["Vehicle", "Remote"]'
namespace mintwareCar {
    const MAX = 1023
    const DEADZONE = 150
    const FAILSAFE_MS = 500

    let leftPin = MintCarPin.P1
    let rightPin = MintCarPin.P0
    let reversed = false

    let lastLeft = 0
    let lastRight = 0

    let remoteStarted = false
    let remoteSpeed = 0
    let remoteDirection = 0
    let lastMessage = 0

    function toPin(pin: MintCarPin): AnalogPin {
        switch (pin) {
            case MintCarPin.P0: return AnalogPin.P0
            case MintCarPin.P1: return AnalogPin.P1
            case MintCarPin.P2: return AnalogPin.P2
            case MintCarPin.P8: return AnalogPin.P8
            case MintCarPin.P12: return AnalogPin.P12
            case MintCarPin.P13: return AnalogPin.P13
            case MintCarPin.P14: return AnalogPin.P14
            case MintCarPin.P15: return AnalogPin.P15
            default: return AnalogPin.P16
        }
    }

    // value -1023..1023 -> 360° servo: 90 = stop, below/above = turning
    function writeWheel(pin: MintCarPin, value: number): void {
        const angle = Math.round(Math.map(value, -MAX, MAX, 0, 180))
        if (angle == 90) {
            pins.analogWritePin(toPin(pin), 0) // signal off: no creeping
        } else {
            pins.servoSetContinuous(toPin(pin), true)
            pins.servoWritePin(toPin(pin), angle)
        }
    }

    // raw tilt (mg) -> -1023..1023 with dead zone
    function shape(raw: number): number {
        const size = Math.abs(raw)
        if (size <= DEADZONE) return 0
        const scaled = Math.min((size - DEADZONE) * MAX / (MAX - DEADZONE), MAX)
        return raw < 0 ? -scaled : scaled
    }

    // mix speed and direction into [left, right], scaled to -1023..1023
    function mix(speed: number, direction: number): number[] {
        speed = Math.constrain(speed, -MAX, MAX)
        direction = Math.constrain(direction, -MAX, MAX)
        if (speed < 0) direction = -direction // reversing: steer like a car, the rear goes where you point
        let left = speed + direction
        let right = speed - direction
        const peak = Math.max(Math.abs(left), Math.abs(right))
        if (peak > MAX) { // keep the ratio, do not clip
            left = left * MAX / peak
            right = right * MAX / peak
        }
        return [left, right]
    }

    /**
     * Drive the vehicle. Speed moves it forward or backward, direction steers it.
     * With speed 0 the vehicle turns on the spot. When driving backward the steering is inverted, like in a car.
     * @param speed forward (positive) or backward (negative), from -1023 to 1023, eg: 500
     * @param direction right (positive) or left (negative), from -1023 to 1023, eg: 0
     */
    //% blockId=mintwarecar_drive
    //% help=github:mintware-car/docs/drive
    //% block="drive speed %speed direction %direction"
    //% speed.min=-1023 speed.max=1023 speed.defl=500
    //% direction.min=-1023 direction.max=1023 direction.defl=0
    //% group="Vehicle" weight=100
    export function drive(speed: number, direction: number): void {
        const wheels = mix(speed, direction)
        let left = wheels[0]
        let right = wheels[1]
        if (reversed) {
            left = -left
            right = -right
        }
        lastLeft = left
        lastRight = right
        writeWheel(leftPin, left)
        writeWheel(rightPin, -right) // right servo is mounted mirrored
    }

    /**
     * Stop both motors.
     */
    //% blockId=mintwarecar_stop
    //% help=github:mintware-car/docs/stop
    //% block="stop car"
    //% group="Vehicle" weight=90
    export function stop(): void {
        lastLeft = 0
        lastRight = 0
        pins.analogWritePin(toPin(leftPin), 0)
        pins.analogWritePin(toPin(rightPin), 0)
    }

    /**
     * Choose the pins of the two motors. Default: left P1, right P0.
     * @param left pin of the left motor
     * @param right pin of the right motor
     */
    //% blockId=mintwarecar_setpins
    //% help=github:mintware-car/docs/set-pins
    //% block="set motor pins left %left right %right"
    //% left.defl=MintCarPin.P1 right.defl=MintCarPin.P0
    //% group="Vehicle" weight=80
    export function setPins(left: MintCarPin, right: MintCarPin): void {
        leftPin = left
        rightPin = right
    }

    /**
     * Swap the driving sense of both motors. Use it when the car drives backward
     * although you send a positive speed.
     * @param reverse true swaps forward and backward
     */
    //% blockId=mintwarecar_reverse
    //% help=github:mintware-car/docs/reverse-motors
    //% block="reverse motors %reverse"
    //% reverse.shadow=toggleYesNo
    //% group="Vehicle" weight=70
    export function reverseMotors(reverse: boolean): void {
        reversed = reverse
    }

    /**
     * Follow the remote control: the vehicle drives with the values it receives.
     * It stops by itself when nothing arrives for half a second.
     * Call it once at the start, after setting the radio group.
     */
    //% blockId=mintwarecar_follow
    //% help=github:mintware-car/docs/follow-remote
    //% block="follow remote control"
    //% group="Vehicle" weight=60
    export function followRemote(): void {
        if (remoteStarted) return
        remoteStarted = true
        radio.onReceivedValue(function (name: string, value: number) {
            if (name == "s") {
                remoteSpeed = value
                lastMessage = input.runningTime()
            } else if (name == "d") { // sent last: drive now
                remoteDirection = value
                lastMessage = input.runningTime()
                drive(remoteSpeed, remoteDirection)
            }
        })
        control.inBackground(function () {
            while (true) {
                if (lastMessage > 0 && input.runningTime() - lastMessage > FAILSAFE_MS) {
                    lastMessage = 0
                    remoteSpeed = 0
                    remoteDirection = 0
                    stop()
                }
                basic.pause(100)
            }
        })
    }

    /**
     * Value of the left wheel from the last drive command: positive = forward, negative = backward.
     * It is 0 after stop car. Use it to show on the display what the vehicle does.
     */
    //% blockId=mintwarecar_leftwheel
    //% help=github:mintware-car/docs/left-wheel
    //% block="left wheel"
    //% group="Vehicle" weight=50
    export function leftWheel(): number {
        return lastLeft
    }

    /**
     * Value of the right wheel from the last drive command: positive = forward, negative = backward.
     * It is 0 after stop car. Use it to show on the display what the vehicle does.
     */
    //% blockId=mintwarecar_rightwheel
    //% help=github:mintware-car/docs/right-wheel
    //% block="right wheel"
    //% group="Vehicle" weight=40
    export function rightWheel(): number {
        return lastRight
    }

    /**
     * Set the radio group. Remote control and vehicle need the same group.
     * @param group radio group from 0 to 255, eg: 10
     */
    //% blockId=mintwarecar_setgroup
    //% help=github:mintware-car/docs/set-radio-group
    //% block="car radio group %group"
    //% group="Remote" weight=100
    //% group.min=0 group.max=255 group.defl=10
    export function setRadioGroup(group: number): void {
        radio.setGroup(Math.constrain(group, 0, 255))
        radio.setTransmitPower(7)
    }

    /**
     * Send speed and direction to the vehicle.
     * @param speed from -1023 to 1023, eg: 500
     * @param direction from -1023 to 1023, eg: 0
     */
    //% blockId=mintwarecar_send
    //% help=github:mintware-car/docs/send-control
    //% block="send speed %speed direction %direction"
    //% speed.min=-1023 speed.max=1023 speed.defl=0
    //% direction.min=-1023 direction.max=1023 direction.defl=0
    //% group="Remote" weight=90
    export function sendControl(speed: number, direction: number): void {
        radio.sendValue("s", Math.constrain(speed, -MAX, MAX))
        radio.sendValue("d", Math.constrain(direction, -MAX, MAX))
    }

    /**
     * Speed from the tilt of the micro:bit: tilt forward = positive, backward = negative.
     * Small tilts are ignored (dead zone).
     */
    //% blockId=mintwarecar_tiltspeed
    //% help=github:mintware-car/docs/tilt-speed
    //% block="tilt speed"
    //% group="Remote" weight=80
    export function tiltSpeed(): number {
        return shape(-input.acceleration(Dimension.Y))
    }

    /**
     * Direction from the tilt of the micro:bit: tilt right = positive, left = negative.
     * Small tilts are ignored (dead zone).
     */
    //% blockId=mintwarecar_tiltdirection
    //% help=github:mintware-car/docs/tilt-direction
    //% block="tilt direction"
    //% group="Remote" weight=70
    export function tiltDirection(): number {
        return shape(input.acceleration(Dimension.X))
    }

    /**
     * Left wheel value for a speed and direction, without driving. Use it on the remote control.
     * @param speed from -1023 to 1023, eg: 500
     * @param direction from -1023 to 1023, eg: 0
     */
    //% blockId=mintwarecar_leftwheelfor
    //% help=github:mintware-car/docs/left-wheel-for
    //% block="left wheel for speed %speed direction %direction"
    //% speed.min=-1023 speed.max=1023 speed.defl=0
    //% direction.min=-1023 direction.max=1023 direction.defl=0
    //% group="Remote" weight=60
    export function leftWheelFor(speed: number, direction: number): number {
        return mix(speed, direction)[0]
    }

    /**
     * Right wheel value for a speed and direction, without driving. Use it on the remote control.
     * @param speed from -1023 to 1023, eg: 500
     * @param direction from -1023 to 1023, eg: 0
     */
    //% blockId=mintwarecar_rightwheelfor
    //% help=github:mintware-car/docs/right-wheel-for
    //% block="right wheel for speed %speed direction %direction"
    //% speed.min=-1023 speed.max=1023 speed.defl=0
    //% direction.min=-1023 direction.max=1023 direction.defl=0
    //% group="Remote" weight=50
    export function rightWheelFor(speed: number, direction: number): number {
        return mix(speed, direction)[1]
    }
}
