import { Code } from "@mantine/core"
import { z } from "zod"
import { VitaSchema } from "~/types/Schema"

function SchemaPage() {
  const jsonSchema = z.toJSONSchema(VitaSchema, { unrepresentable: "any" })
  return <Code block>{JSON.stringify(jsonSchema, null, 2)}</Code>
}

export default SchemaPage
