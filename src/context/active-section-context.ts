import { createContext, useContext } from "react";
import type { SectionId } from "@/types";

export interface ActiveSectionContextValue {
    activeSection: SectionId;
    setActiveSection: (section: SectionId) => void;
}

export const ActiveSectionContext = createContext<ActiveSectionContextValue | null>(null);

export const useActiveSection = (): ActiveSectionContextValue => {
    const context = useContext(ActiveSectionContext);
    if (!context) {
        throw new Error("useActiveSection must be used within ActiveSectionProvider");
    }
    return context;
};
