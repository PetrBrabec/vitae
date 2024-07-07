import { createContext } from "react";
import { defaultVita, type Vita } from "~/types/Schema";

export const VitaContext = createContext<Vita>(defaultVita)