import { useMemo, useState, type ReactNode } from "react";
import type { SectionId } from "@/types";
import { ActiveSectionContext } from "./active-section-context";

export const ActiveSectionProvider = ({ children }: { children: ReactNode }) => {
    const [activeSection, setActiveSection] = useState<SectionId>("home");
    const value = useMemo(() => ({ activeSection, setActiveSection }), [activeSection]);

    return <ActiveSectionContext.Provider value={value}>{children}</ActiveSectionContext.Provider>;
};
