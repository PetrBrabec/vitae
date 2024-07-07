import { useContext, useMemo } from "react"
import { VitaContext } from "./VitaContext"

export const useVita = () => useContext(VitaContext)

export const useVitaItem = (id: string) => {
  const vita = useVita()
  const vitaItem = vita.vitaItems.find((item) => item.id === id)
  const vitaItemVerticals = useMemo(() => vita.vitaItemVerticals.filter(
    (viv) => viv.vitaItemId === id
  ).map((viv) => {
    const vitaVertical = vita.vitaVerticals.find((vertical) => vertical.id === viv.vitaVerticalId)
    if (!vitaVertical) {
      throw new Error(`Vita vertical with id ${viv.vitaVerticalId} not found`)
    }
    return {
      ...viv,
      vitaVertical,
    }
  }), [id, vita.vitaItemVerticals, vita.vitaVerticals])

  const vitaItemSkills = useMemo(() => vita.vitaItemSkills.filter(
    (vis) => vis.vitaItemId === id
  ).map((vis) => {
    const vitaSkill = vita.vitaSkills.find((skill) => skill.id === vis.vitaSkillId)
    if (!vitaSkill) {
      throw new Error(`Vita skill with id ${vis.vitaSkillId} not found`)
    }
    return {
      ...vis,
      vitaSkill,
    }
  }), [id, vita.vitaItemSkills, vita.vitaSkills])

  if (!vitaItem) {
    throw new Error(`Vita item with id ${id} not found`)
  }

  return {
    vitaItem,
    vitaItemVerticals,
    vitaItemSkills,
  }
}