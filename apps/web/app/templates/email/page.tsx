import { Button } from "@workspace/ui/components/button"
import SidebarWrapper from "../../Sidebar"
import { columns, Payment } from "./columns"
import { DataTable } from "../../../components/data-table"
import { DrawerWithSides } from "./Drawer"
import { AddEmailTemplateModal } from "./AddModal"

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
    },
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
    },
  ]
}

export default async function Page() {
  const data = await getData()

  return (
    <SidebarWrapper
      breadcrumbs={[
        { title: "Templates", url: "#" },
        { title: "Email", url: "/templates/email" },
      ]}
    >
      <div className="container mx-auto px-20 py-10">
        <div className="mb-4 flex items-center justify-between">
          <div />
          <DrawerWithSides
            side="bottom"
            btnTitle="Add Template"
            className="h-fit"
          >
            <div className="no-scrollbar overflow-y-auto px-4">
              <AddEmailTemplateModal />
            </div>
          </DrawerWithSides>
        </div>
        <DataTable columns={columns} data={data} />
      </div>
    </SidebarWrapper>
  )
}
