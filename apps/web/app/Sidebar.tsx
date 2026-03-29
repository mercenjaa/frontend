import { AppSidebar } from "@/app/sidebar/sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@workspace/ui/components/breadcrumb"
import { Separator } from "@workspace/ui/components/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@workspace/ui/components/sidebar"
import { Fragment, ReactNode } from "react"

export default function SidebarWrapper(props: {
  children: ReactNode
  breadcrumbs: { title: string; url: string }[]
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-vertical:h-4 data-vertical:self-auto"
            />
            <Breadcrumb>
              <BreadcrumbList>
                {props.breadcrumbs.map((crumbs, i) => {
                  if (props.breadcrumbs.length - 1 === i) {
                    return (
                      <Fragment key={i}>
                        <BreadcrumbItem>
                          <BreadcrumbPage>{crumbs.title}</BreadcrumbPage>
                        </BreadcrumbItem>
                      </Fragment>
                    )
                  }
                  return (
                    <Fragment key={i}>
                      <BreadcrumbItem className="hidden md:block">
                        <BreadcrumbLink href={crumbs.url}>
                          {crumbs.title}
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                      {props.breadcrumbs.length - 1 !== i && (
                        <BreadcrumbSeparator className="hidden md:block" />
                      )}
                    </Fragment>
                  )
                })}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        {/* <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          <div className="grid auto-rows-min gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
          </div>
          <div className="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" />
        </div> */}
        {props.children}
      </SidebarInset>
    </SidebarProvider>
  )
}
