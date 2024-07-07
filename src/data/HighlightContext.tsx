import React from "react"
import { createContext } from "react"

export const HighlightingContext = createContext<{
  vitaSkillIds: string[]
  vitaVerticalIds: string[]
  toggleSkillHighlight: (vitaSkillId: string) => void
  toggleVerticalHighlight: (vitaVerticalId: string) => void
  isSkillHighlighted: (vitaSkillId: string) => boolean
  isVerticalHighlighted: (vitaVerticalId: string) => boolean
}>({
  vitaSkillIds: [],
  vitaVerticalIds: [],
  toggleSkillHighlight: () => { throw new Error("Highlight context not provided") },
  toggleVerticalHighlight: () => { throw new Error("Highlight context not provided") },
  isSkillHighlighted: () => { throw new Error("Highlight context not provided") },
  isVerticalHighlighted: () => { throw new Error("Highlight context not provided") },
})

export const HighlightContextProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  // verticals
  const [vitaVerticalIds, setHighlightedVitaVerticalIds] =
    React.useState<string[]>([])

  const isVerticalHighlighted = React.useCallback(
    (vitaVerticalId: string) => vitaVerticalIds.includes(vitaVerticalId),
    [vitaVerticalIds]
  )

  const toggleVerticalHighlight = React.useCallback(
    (vitaVerticalId: string) => {
      setHighlightedVitaVerticalIds((current) =>
        current.includes(vitaVerticalId)
          ? current.filter((item) => item !== vitaVerticalId)
          : [...current, vitaVerticalId]
      )
    },
    []
  )

  // skills
  const [vitaSkillIds, setHighlightedSkillIds] = React.useState<string[]>([])

  const isSkillHighlighted = React.useCallback(
    (vitaSkillId: string) => vitaSkillIds.includes(vitaSkillId),
    [vitaSkillIds]
  )

  const toggleSkillHighlight = React.useCallback(
    (vitaSkillId: string) => {
      setHighlightedSkillIds(
        vitaSkillIds.includes(vitaSkillId)
          ? vitaSkillIds.filter((item) => item !== vitaSkillId)
          : [...vitaSkillIds, vitaSkillId]
      )
    },
    [vitaSkillIds]
  )
  
  return (
    <HighlightingContext.Provider
      value={{
        vitaSkillIds,
        vitaVerticalIds,
        toggleSkillHighlight,
        toggleVerticalHighlight,
        isSkillHighlighted,
        isVerticalHighlighted,
      }}
    >
      {children}
    </HighlightingContext.Provider>
  )
}