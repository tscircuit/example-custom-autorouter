import { SimpleCustomAutorouter } from "./src/simple-custom-autorouter"

const LEFT_HEADER_X = -13
const RIGHT_HEADER_X = 13

export default () => (
  <board
    width="34mm"
    height="22mm"
    layers={4}
    minTraceWidth={0.18}
    nominalTraceWidth={0.22}
    minViaPadDiameter={0.55}
    minViaHoleDiameter={0.3}
    pcbStyle={{
      viaPadDiameter: 0.55,
      viaHoleDiameter: 0.3,
    }}
    autorouter={{
      algorithmFn: async (simpleRouteJson) =>
        new SimpleCustomAutorouter(simpleRouteJson),
    }}
  >
    <pinheader
      name="J_LEFT"
      pinCount={4}
      pitch="2.54mm"
      pcbX={LEFT_HEADER_X}
      pcbY={0}
      pcbOrientation="vertical"
      schX={-5}
      schY={0}
      schFacingDirection="right"
    />
    <pinheader
      name="J_RIGHT"
      pinCount={4}
      pitch="2.54mm"
      pcbX={RIGHT_HEADER_X}
      pcbY={0}
      pcbOrientation="vertical"
      schX={5}
      schY={0}
      schFacingDirection="left"
    />

    <hole name="CENTER_MOUNT" diameter="3.2mm" pcbX={0} pcbY={0} />

    <silkscreentext
      text="CUSTOM ROUTER"
      pcbX={0}
      pcbY={9}
      fontSize="1mm"
      anchorAlignment="center"
    />

    <trace from=".J_LEFT > .pin1" to=".J_RIGHT > .pin4" />
    <trace from=".J_LEFT > .pin2" to=".J_RIGHT > .pin3" />
    <trace from=".J_LEFT > .pin3" to=".J_RIGHT > .pin2" />
    <trace from=".J_LEFT > .pin4" to=".J_RIGHT > .pin1" />
  </board>
)
