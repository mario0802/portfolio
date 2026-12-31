import type { Tool } from "@/types";

import awsLogo from "@/assets/image/logos/aws.webp";
import claudeLogo from "@/assets/image/logos/claude.webp";
import dockerLogo from "@/assets/image/logos/dockerLogo.png";
import flutterLogo from "@/assets/image/logos/flutter.png";
import javascriptLogo from "@/assets/image/logos/javascript.webp";
import kafkaLogo from "@/assets/image/logos/kafka.png";
import nestLogo from "@/assets/image/logos/nestLogo.svg";
import dotnetLogo from "@/assets/image/logos/netLogo.png";
import openAiLogo from "@/assets/image/logos/open ai.webp";
import postgresLogo from "@/assets/image/logos/postgresLogo.png";
import pythonLogo from "@/assets/image/logos/python.png";
import reactLogo from "@/assets/image/logos/reactLogo.png";
import redisLogo from "@/assets/image/logos/redis.svg";
import sqlServerLogo from "@/assets/image/logos/sqlServerLogo.svg";
import typescriptLogo from "@/assets/image/logos/tyescript.png";

/** Single source of truth for every technology shown on the site. */
export const TOOLS = {
    javascript: { name: "JavaScript", logo: javascriptLogo },
    typescript: { name: "TypeScript", logo: typescriptLogo },
    react: { name: "React", logo: reactLogo },
    flutter: { name: "Flutter", logo: flutterLogo },
    nest: { name: "Nest.js", logo: nestLogo },
    dotnet: { name: ".NET", logo: dotnetLogo },
    python: { name: "Python", logo: pythonLogo },
    postgres: { name: "PostgreSQL", logo: postgresLogo },
    sqlServer: { name: "SQL Server", logo: sqlServerLogo },
    redis: { name: "Redis", logo: redisLogo },
    // Wide logo with dark text: crop it to the symbol and turn it white.
    kafka: { name: "Kafka", logo: kafkaLogo, logoClassName: "object-cover object-left invert" },
    docker: { name: "Docker", logo: dockerLogo },
    aws: { name: "AWS", logo: awsLogo, logoClassName: "brightness-0 invert" },
    openAi: { name: "OpenAI", logo: openAiLogo, logoClassName: "invert" },
    claude: { name: "Claude", logo: claudeLogo },
} as const satisfies Record<string, Tool>;

export const TOOLBOX: Tool[] = Object.values(TOOLS);
