import { Rpc } from "@opencode/plugin/rpc"

export const TrackerBinding = Rpc.define({
  id: "tracker-auto",
  methods: {
    bind: {
      input: {
        type: "object",
        properties: {
          sessionID: { type: "string" },
          pane: { type: "string" },
        },
        required: ["sessionID", "pane"],
        additionalProperties: false,
      },
      output: { type: "object", additionalProperties: false },
      errors: {
        invalid_binding: { type: "object", additionalProperties: false },
      },
    },
  },
  events: {},
})
