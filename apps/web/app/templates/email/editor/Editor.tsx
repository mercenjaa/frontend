"use client"
import React, { useRef } from "react"
import EmailEditor, { EditorRef, EmailEditorProps } from "react-email-editor"

export default function Editor() {
  //   const exportHtml = () => {
  //     const unlayer = emailEditorRef.current?.editor
  //     unlayer?.exportHtml((data) => {
  //       const { html } = data
  //       console.log("exportHtml", html)
  //     })
  //   }

  //   const onReady = (unlayer) => {
  //     // editor is ready
  //     // you can load a design here if needed
  //     // unlayer.loadDesign(templateJson);
  //   }

  //   return (
  //     <div>
  //       <button onClick={exportHtml}>Export HTML</button>
  //       <EmailEditor ref={emailEditorRef} onReady={onReady} />
  //     </div>
  //   )
  // }

  const emailEditorRef = useRef<EditorRef>(null)

  const exportHtml = () => {
    const unlayer = emailEditorRef.current?.editor

    unlayer?.exportHtml((data) => {
      const { design, html } = data
      console.log("exportHtml", html)
    })
  }

  const onReady: EmailEditorProps["onReady"] = (unlayer) => {
    // editor is ready
    // you can load your template here;
    // the design json can be obtained by calling
    // unlayer.loadDesign(callback) or unlayer.exportHtml(callback)
    // const templateJson = { DESIGN JSON GOES HERE };
    // unlayer.loadDesign(templateJson);
  }

  return (
    <div className="m-0 no-scrollbar h-screen w-screen p-0">
      {/* <div className="h-[20px]">
        <button onClick={exportHtml}>Export HTML</button>
      </div> */}

      <EmailEditor
        ref={emailEditorRef}
        onReady={onReady}
        style={{
          height: "calc(100vh - 50px)",
          width: "100vw",
        }}
        // minHeight="95vh"
        options={{
          className: "m-o p-0 bg-blue-500",
          devices: ["desktop", "mobile", "tablet"],
          //   fonts: Fonts,
          displayMode: "email",
          tools: {},
          customCSS: ["bg-blue-500"],
          appearance: {
            panels: {
              tools: {
                collapsible: true,
                dock: "left",
                tabs: {
                  body: {
                    visible: true,
                  },
                },
              },
            },
            actionBar: {
              placement: "top",
            },
            theme: {
              isDark: true,
              isClassic: true,
              components: {
                // button: {
                //   backgroundColor: "#000000",
                //   color: "#ffffff",
                // },
              },
            },
          },
        }}
      />
    </div>
  )
}
