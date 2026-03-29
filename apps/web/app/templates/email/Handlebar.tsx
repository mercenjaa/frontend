import React from "react"
import Handlebars from "handlebars"
import { sampleHb } from "./hb"

const templateSource = `
  <div>
    <h1>{{title}}</h1>
    <p>{{description}}</p>
  </div>
`

// const template = Handlebars.compile(sampleHb)

const data = {
  title: "Hello World",
  description: "This is rendered using Handlebars in React",
}

export default function RenderHandleBar(props: {
  template: string
  data: Object
}) {
  const template = Handlebars.compile(props.template)
  const html = template(props.data)

  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
