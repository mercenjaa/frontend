"use client"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@workspace/ui/components/drawer"
import { Button } from "@workspace/ui/components/button"
import { ReactNode } from "react"
import { cn } from "@workspace/ui/lib/utils"

type ISides = "top" | "right" | "left" | "bottom"
export function DrawerWithSides(props: {
  side: ISides
  btnTitle: string
  className?: string
  children: ReactNode
  header?: {
    title: string
    description: string
  }
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <Drawer direction={props.side} onClose={() => {}}>
        <DrawerTrigger asChild>
          <Button variant="outline" className="capitalize">
            {props.btnTitle}
          </Button>
        </DrawerTrigger>

        <DrawerContent
          className={cn(
            // "data-[vaul-drawer-direction=bottom]:max-h-[50vh] data-[vaul-drawer-direction=top]:max-h-[50vh]",
            props.className
          )}
        >
          {props.header && (
            <DrawerHeader>
              <DrawerTitle>{props.header.title}</DrawerTitle>
              <DrawerDescription>{props.header.description}</DrawerDescription>
            </DrawerHeader>
          )}
          {props.children}
          {/* <DrawerFooter>
            <Button>Submit</Button>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
          </DrawerFooter> */}
        </DrawerContent>
      </Drawer>
    </div>
  )
}
