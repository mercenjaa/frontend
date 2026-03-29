import RenderHandleBar from "./Handlebar"
import { sampleHb } from "./hb"
import { Resizable } from "./Resizable"

export function AddEmailTemplateModal() {
  return (
    <Resizable
      sections={[
        {
          defaultSize: "50%",
          comps: Array.from({ length: 5 }).map((_, index) => (
            <p
              key={index}
              className="style-lyra:mb-2 style-lyra:leading-relaxed mb-4 leading-normal"
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident,
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          )),
        },
        {
          defaultSize: "50%",
          comps: (
            <RenderHandleBar
              template={sampleHb}
              data={{ firstName: "Philix" }}
            />
          ),
        },
      ]}
    />
  )
}
