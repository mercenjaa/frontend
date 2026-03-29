import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@workspace/ui/components/resizable"
import { Fragment, ReactNode } from "react"

type IDefaultSizes = "25%" | "50%" | "75%"
export function Resizable(props: {
  sections: { comps: ReactNode; defaultSize?: IDefaultSizes }[]
}) {
  return (
    <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
      {props.sections.map((panel, i) => {
        return (
          <Fragment key={i}>
            <ResizablePanel defaultSize={panel.defaultSize}>
              {panel.comps}
            </ResizablePanel>
            {props.sections.length - 1 !== i && <ResizableHandle  withHandle />}
          </Fragment>
        )
      })}
    </ResizablePanelGroup>
  )
}
