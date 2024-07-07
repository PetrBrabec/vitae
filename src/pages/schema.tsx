import { Code } from "@mantine/core"
import { zodToJsonSchema } from "zod-to-json-schema"
import { VitaSchema } from "~/types/Schema"

function SchemaPage() {
  const jsonSchema = zodToJsonSchema(VitaSchema)
  return <Code block>{JSON.stringify(jsonSchema, null, 2)}</Code>
}

export default SchemaPage
