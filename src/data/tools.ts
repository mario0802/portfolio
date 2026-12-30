import type { Tool } from "@/types";

import dockerLogo from "@/assets/image/logos/dockerLogo.png";
import javascriptLogo from "@/assets/image/logos/javascript.webp";
import nestLogo from "@/assets/image/logos/nestLogo.svg";
import dotnetLogo from "@/assets/image/logos/netLogo.png";
import postgresLogo from "@/assets/image/logos/postgresLogo.png";
import pythonLogo from "@/assets/image/logos/python.png";
import reactLogo from "@/assets/image/logos/reactLogo.png";
import sqlServerLogo from "@/assets/image/logos/sqlServerLogo.svg";
import typescriptLogo from "@/assets/image/logos/tyescript.png";

/** Single source of truth for every technology shown on the site. */
export const TOOLS = {
    javascript: { name: "JavaScript", logo: javascriptLogo },
    typescript: { name: "TypeScript", logo: typescriptLogo },
    react: { name: "React", logo: reactLogo },
    nest: { name: "Nest.js", logo: nestLogo },
    dotnet: { name: ".NET", logo: dotnetLogo },
    python: { name: "Python", logo: pythonLogo },
    postgres: { name: "PostgreSQL", logo: postgresLogo },
    sqlServer: { name: "SQL Server", logo: sqlServerLogo },
    docker: { name: "Docker", logo: dockerLogo },
} as const satisfies Record<string, Tool>;

export const TOOLBOX: Tool[] = Object.values(TOOLS);
