import type { Project } from "@/types";
import { PROFILE } from "./profile";

const RPS_REPO = "https://github.com/mario0802/rpsReactFrontend";

/** Base URL of the S3 bucket that hosts the portfolio images. */
const S3_BASE_URL = "https://mario-bucket-73323.s3.us-east-2.amazonaws.com/portafolio";

/** Builds the S3 URL of an image stored at `portafolio/<folder>/<file>`. */
const s3Image = (folder: string, file: string): string => `${S3_BASE_URL}/${folder}/${file}`;

const POKE1 = s3Image("PokeMCP", "001.png");
const POKE2 = s3Image("PokeMCP", "002.png");
const POKE3 = s3Image("PokeMCP", "003.png");
const POKE4 = s3Image("PokeMCP", "004.png");
const POKE5 = s3Image("PokeMCP", "005.png");
const POKE6 = s3Image("PokeMCP", "006.png");

const TICKETS1 = s3Image("ticketsConcert", "001.png");
const TICKETS2 = s3Image("ticketsConcert", "002.png");
const TICKETS3 = s3Image("ticketsConcert", "003.png");
const TICKETS4 = s3Image("ticketsConcert", "004.png");
const TICKETS5 = s3Image("ticketsConcert", "005.png");
const TICKETS6 = s3Image("ticketsConcert", "006.png");
const TICKETS7 = s3Image("ticketsConcert", "007.png");
const TICKETS8 = s3Image("ticketsConcert", "008.png");
const TICKETS9 = s3Image("ticketsConcert", "009.png");

const WAREHOUSE1 = s3Image("warehouse", "001.png");
const WAREHOUSE2 = s3Image("warehouse", "002.png");
const WAREHOUSE3 = s3Image("warehouse", "003.png");
const WAREHOUSE4 = s3Image("warehouse", "004.png");
const WAREHOUSE5 = s3Image("warehouse", "005.png");
const WAREHOUSE6 = s3Image("warehouse", "006.png");

const GASTOS1 = s3Image("gastos", "001.png");
const GASTOS2 = s3Image("gastos", "002.png");
const GASTOS3 = s3Image("gastos", "003.png");

const RPS1 = s3Image("rpsGame", "001.png");
const RPS2 = s3Image("rpsGame", "002.png");
const RPS3 = s3Image("rpsGame", "003.png");
const RPS4 = s3Image("rpsGame", "004.png");
const RPS5 = s3Image("rpsGame", "005.png");
const RPS6 = s3Image("rpsGame", "006.png");
const RPS7 = s3Image("rpsGame", "007.png");

const PERSONAL1 = s3Image("personal", "001.jpeg");
const PERSONAL2 = s3Image("personal", "002.jpeg");
const PERSONAL3 = s3Image("personal", "003.jpeg");
const PERSONAL4 = s3Image("personal", "004.jpeg");

const CONTADOR1 = s3Image("contador", "001.jpeg");
const CONTADOR2 = s3Image("contador", "002.jpeg");
const CONTADOR3 = s3Image("contador", "003.jpeg");

const BOT1 = s3Image("bot", "001.jpeg");

const KAFKA1 = s3Image("kafkaShop", "001.png");
const KAFKA2 = s3Image("kafkaShop", "002.png");
const KAFKA3 = s3Image("kafkaShop", "003.png");
const KAFKA4 = s3Image("kafkaShop", "004.png");
const KAFKA5 = s3Image("kafkaShop", "005.png");
const KAFKA6 = s3Image("kafkaShop", "006.png");
const LOCATE1 = s3Image("locateme", "001.png");
const LOCATE2 = s3Image("locateme", "002.png");
const LOCATE3 = s3Image("locateme", "003.png");
const LOCATE4 = s3Image("locateme", "004.png");
const LOCATE5 = s3Image("locateme", "005.png");
const LOCATE6 = s3Image("locateme", "006.png");
const LOCATE7 = s3Image("locateme", "007.png");
const LOCATE8 = s3Image("locateme", "008.png");

const VOICE1 = s3Image("assistant", "001.png");
const VOICE2 = s3Image("assistant", "002.png");
const VOICE3 = s3Image("assistant", "003.png");
const VOICE4 = s3Image("assistant", "004.png");
const VOICE5 = s3Image("assistant", "005.png");

const RESTAURANT1 = s3Image("restaurant", "001.png");
const RESTAURANT2 = s3Image("restaurant", "002.png");
const RESTAURANT3 = s3Image("restaurant", "003.png");
const RESTAURANT4 = s3Image("restaurant", "004.png");
const RESTAURANT5 = s3Image("restaurant", "005.png");
const RESTAURANT6 = s3Image("restaurant", "006.png");
const RESTAURANT7 = s3Image("restaurant", "007.png");
const RESTAURANT8 = s3Image("restaurant", "008.png");
const RESTAURANT9 = s3Image("restaurant", "009.png");
const RESTAURANT10 = s3Image("restaurant", "010.png");
const RESTAURANT11 = s3Image("restaurant", "011.png");
const RESTAURANT12 = s3Image("restaurant", "012.png");
const RESTAURANT13 = s3Image("restaurant", "013.png");
const RESTAURANT14 = s3Image("restaurant", "014.png");

export const projects: Project[] = [
    {
        id: 9,
        name: "PokeMCP",
        description:
            "A full-stack AI assistant for exploring Pokémon and managing a personal Pokédex and teams through natural conversation. A custom Model Context Protocol (MCP) server combines live Pokémon data with the user's own collection. An AI agent decides which tools to call, and the interface streams its replies while showing the results as visual components.",
        features: [
            "Custom MCP server: typed tools for looking up Pokémon and managing a Pokédex and teams, available to local and remote clients",
            "Conversational agent: understands requests like \"find the yellow electric mouse\", checks the personal Pokédex first, and falls back to a public Pokémon database",
            "Chat-driven interface: tool results become Pokémon cards, team lists and team details alongside the conversation",
            "Real-time streaming: replies and tool activity arrive live, so users can see what the agent is doing",
            "Team management: create, edit and delete teams of up to six Pokémon from the chat",
            "Confirmation before deleting: the agent is instructed to ask before deleting a team or removing a Pokémon from the Pokédex",
        ],
        problem:
            "Language models can't access private data on their own, and they may invent facts. Connecting them to real systems often means writing integrations tied to a single app. PokeMCP puts public and personal data behind one standard interface. The assistant is directed to use tools for Pokémon data instead of relying on memory, and it can act on the user's own collection. Because the server follows MCP, other compatible clients can use the same tools without rewriting the business logic.",
        learnings: [
            "MCP design: writing clear tool descriptions, typed parameters and structured results that a model can use reliably",
            "Agent orchestration: building a loop where the agent reasons and calls tools, with conversation memory and step limits",
            "Clean architecture: keeping tools thin and separating domain, application and infrastructure code",
            "Event-driven UI: defining a streaming contract between the backend and the frontend",
            "Testing AI applications: using scripted models and fake tools to test the agent without calling external services",
            "Model integration: handling differences between model APIs, such as changes in response format",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["AI agent", "MCP", "Conversational UI"],
        images: [POKE1, POKE2, POKE3, POKE4, POKE5, POKE6],
        coverImage: POKE1,
    },
    {
        id: 5,
        name: "tickets.net",
        description:
            "A full-stack concert ticketing platform designed for high-demand sales. Buyers join a virtual queue, pick their seats on a map, and pay while those seats are temporarily held for them. Behind the site, five independent services handle accounts and catalog, the queue, seat inventory, orders and payments.",
        features: [
            "Virtual waiting queue: limits how many buyers can shop at once and admits the rest in order of arrival",
            "Interactive seat map: buyers choose seats by section, and each selection is held for a limited time",
            "Atomic seat locking: two buyers can never hold the same seat at once",
            "Event-driven order flow: payment and order events keep the services in sync",
            "Idempotent payments: a retry doesn't create a duplicate charge (simulated payment gateway)",
            "Two-token security: one token identifies the user, and a second, per-concert token grants access to seats, orders and payment",
            "Tested frontend: 396 automated tests, plus light and dark themes",
        ],
        problem:
            "When a popular concert goes on sale, thousands of people try to buy the same seats at the same moment. This can lead to overloaded systems, double-booked seats, duplicate charges and a frustrating experience. tickets.net addresses this by controlling how many buyers enter at once, holding seats while they check out, and making payment retries safe.",
        learnings: [
            "Handling concurrency: using atomic operations and expiring locks to avoid race conditions",
            "Designing microservices: splitting a system by business domain, with a separate database for each service that stores relational data",
            "Working with eventual consistency: coordinating services through events and safely processing the same message twice",
            "Structuring backend code: separating reads from writes, validating every request and organizing code by feature",
            "Building a resilient frontend: managing expiring sessions, countdowns, seat conflicts and API errors clearly",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["Ticketing", "Virtual queue", "Microservices"],
        images: [TICKETS1, TICKETS2, TICKETS3, TICKETS4, TICKETS5, TICKETS6, TICKETS7, TICKETS8, TICKETS9],
        coverImage: TICKETS1,
    },
    {
        id: 11,
        name: "VoiceTalk",
        description:
            "A full-stack voice assistant that answers questions about the user's own documents. Users upload files, ask by text or voice, and a 3D avatar speaks the answer in Spanish with synchronized lip movement. Behind it, a retrieval-augmented generation (RAG) pipeline finds the relevant passages and cites the document and page behind each answer.",
        features: [
            "Talk or type: ask by chat or microphone, and spoken questions are transcribed automatically",
            "3D talking avatar: natural-sounding speech with lip movements driven by the timing data of the generated voice",
            "Answers with sources: each response links its claims to the document and page they came from",
            "Hybrid search: combines semantic and full-text search, so it can match both meaning and exact terms",
            "Background document processing: PDF, Word and text files are split and indexed by a separate worker, with live status in the interface",
            "Conversation memory: follow-up questions are understood in the context of earlier messages",
        ],
        problem:
            "Important information is often buried in long documents such as laws, manuals and policies. Keyword search only helps if you know the exact wording, and a general-purpose language model may invent an answer. VoiceTalk lets people ask in their own words, by text or voice. It is directed to answer only from the uploaded documents, show where the information came from, and say so when it finds nothing relevant.",
        learnings: [
            "RAG pipeline design: chunking documents, generating embeddings and grounding answers in retrieved text",
            "Search relevance: merging vector and full-text results with Reciprocal Rank Fusion",
            "Speech integration: capturing microphone audio in the browser, transcribing it and generating spoken replies",
            "Lip synchronization: mapping speech timing marks to the facial shapes of a 3D model",
            "Asynchronous processing: moving slow work to a message queue while keeping the user informed",
            "Graceful degradation: still showing the written answer when voice generation fails",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["RAG", "Voice assistant", "3D avatar"],
        images: [VOICE1, VOICE2, VOICE3, VOICE4, VOICE5],
        coverImage: VOICE1,
    },
    {
        id: 8,
        name: "3D warehouse management system",
        description:
            "A warehouse inventory system with an interactive 3D view of the storage space. It tracks products, showcases and every stock movement, from goods arriving to goods leaving.",
        features: [
            "Interactive 3D warehouse: click a showcase, then a slot, to see the products and quantities stored there",
            "Entries, transfers and exits, with a complete movement history that can be filtered by type",
            "Virtual warehouse that receives all incoming goods before they are placed in a slot",
            "Showcases with configurable rows and columns, where each slot can hold several products",
            "Product catalog with search, status filter and activation or deactivation",
            "Animated forklift that picks up a pallet in the 3D scene",
        ],
        problem:
            "In many warehouses, stock lives in spreadsheets that say how much there is, but not where it is or how it got there. This project links every unit to a location that people can see in 3D, and records each movement permanently, so products are easier to find and differences easier to trace.",
        learnings: [
            "How to keep stock correct when several people move the same product at once, using database transactions and row locks",
            "Why movements are never edited or deleted: a mistake is corrected with a reverse movement, so the history stays reliable",
            "How to turn live API data into a 3D scene that people can explore in the browser",
            "How to build a full-stack product step by step from written specifications, backed by automated tests",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["3D visualization", "Inventory", "Stock traceability"],
        images: [WAREHOUSE4, WAREHOUSE6, WAREHOUSE5, WAREHOUSE1, WAREHOUSE2, WAREHOUSE3],
        coverImage: WAREHOUSE4,
    },
    {
        id: 10,
        name: "Locate Me",
        description:
            "A mobile app that lets groups see each other on a live map. A user creates a room and shares its invite code, and members who choose to share their location appear on the map in real time. A user can belong to several rooms at once. Behind the app, separate services handle accounts and rooms, and live positions.",
        features: [
            "Rooms with invite codes: create a room, set a member limit and share an 8-character code designed to be easy to read aloud",
            "Live room map: members' positions update in real time, and members who stop sending updates appear dimmed",
            "Opt-in sharing: location sharing is off by default, and viewing a room never publishes your own position",
            "Accounts and sessions: registration, login, secure session storage on the device, profile editing and account deletion",
            "Server-side authorization: room membership is always checked on the server, never trusted from the app",
            "Resilient interface: clear loading, empty, offline and error states, with retry options",
        ],
        problem:
            "Coordinating a group often means repeated \"where are you?\" messages or location links sent one by one. Locate Me gives each group, such as a family, a trip or a team, its own shared map. It also addresses privacy: people decide when to share, and only members of their rooms can see their position.",
        learnings: [
            "Microservice boundaries: splitting a system by responsibility, with shared contracts and no service reading another's data directly",
            "Real-time design: authenticating live connections, limiting update frequency, sending an initial snapshot and supporting multiple server instances",
            "Choosing the right storage: fast temporary storage for live positions, and a geographic database for the last known location",
            "Feature-based mobile architecture: separating data, domain and presentation so each layer can be tested on its own",
            "Handling edge cases: simultaneous joins to a nearly full room, duplicate submissions, expired sessions and lost connections",
            "Spec-driven development: defining scope, decisions and acceptance criteria before writing code, with more than 400 automated tests covering the mobile app",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["Mobile app", "Live location", "Privacy"],
        images: [LOCATE1, LOCATE2, LOCATE3, LOCATE4, LOCATE5, LOCATE6, LOCATE7, LOCATE8],
        coverImage: LOCATE1,
    },
    {
        id: 12,
        name: "TableFlow",
        description:
            "A full-stack web platform that lets diners order from a tablet at their table while staff follow every dish from kitchen to delivery. One application serves the whole operation: administrators configure branches, menus and floor plans, waiters manage tables and orders, the kitchen works from a live queue, and each table has its own tablet view.",
        features: [
            "Tablet ordering: guests browse the menu, order dishes, follow their status, call the waiter and request the bill",
            "Split bills: one order can hold several bills, and staff can add more at any time",
            "Dish-level tracking: every dish has its own status and timestamps, from queued to delivered",
            "Kitchen display: one ticket per order, with an alert when a dish waits 10 minutes without being started",
            "Visual floor plans: configurable grid layouts with 2D and 3D views, plus live table availability",
            "Flexible seating: tables can be joined or released while an order is open",
            "Multi-branch access control: six built-in roles, with data scoped to each user's branches",
            "Menu management: categories, products and image galleries with automatic thumbnails",
        ],
        problem:
            "In a busy restaurant, guests wait for a waiter just to order, the kitchen loses track of which dish has been waiting longest, and splitting the bill at the end is slow and error-prone. This platform lets guests order whenever they want, assigns each dish to a bill as it is ordered, and records when each dish changes status. Restaurants with several branches manage them all in one system, with access limited to each user's branches.",
        learnings: [
            "Domain modeling: turning real restaurant rules into entities, state transitions and constraints",
            "Concurrency control: using transactions, row locks and partial unique indexes so two orders can't take the same table",
            "Multi-tenant security: enforcing branch access on the server, with revocable sessions and signed device cookies",
            "Data integrity: freezing prices when ordering, keeping audit fields and versioning the schema with migrations",
            "Role-based UX: designing one app for phones, tablets, kitchen screens and an admin dashboard",
            "Testing and delivery: writing end-to-end API tests against a real database and running the full stack in containers",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["Restaurant", "Tablet ordering", "Kitchen display"],
        images: [
            RESTAURANT1, RESTAURANT2, RESTAURANT3, RESTAURANT4, RESTAURANT5, RESTAURANT6, RESTAURANT7,
            RESTAURANT8, RESTAURANT9, RESTAURANT10, RESTAURANT11, RESTAURANT12, RESTAURANT13, RESTAURANT14,
        ],
        coverImage: RESTAURANT2,
    },
    {
        id: 6,
        name: "AI Expense Tracker",
        description:
            "A full-stack expense tracker that turns a photo of a receipt into a categorized expense record. The user uploads an image, a vision model extracts the business, tax ID, category and total, and the result appears on an analytics dashboard. Independent services communicate through events, so the slow AI step never blocks the upload.",
        features: [
            "AI receipt reading: extracts structured data from JPG, PNG or WEBP images, with no manual typing",
            "Background processing: uploads are queued and analyzed asynchronously, and each capture has a status (received, queued, completed)",
            "Automatic organization: businesses and categories are created the first time they appear and reused afterwards",
            "Analytics dashboard: total spending, breakdown by category, trends by day, week, month or year, and top businesses",
            "Chat notifications: a dedicated service reports whether a receipt was processed or failed",
            "Single entry point: one gateway routes all frontend traffic to the services",
            "Containerized backend: services, databases and messaging are defined together and run as one environment",
        ],
        problem:
            "Tracking expenses by hand is tedious: people lose receipts, mistype amounts and give up on their spreadsheets. This project replaces manual entry with a single photo. It reads and categorizes the receipt, then shows how much was spent, on what and where.",
        learnings: [
            "Event-driven microservices: splitting a system by responsibility and connecting it through integration events",
            "Clean Architecture, DDD and CQRS: separating domain, application and infrastructure, and handling commands and queries independently",
            "Practical AI integration: turning an unstructured image into typed data and saving it in a relational database",
            "Data ownership: giving the receiver and processor their own databases, which means accepting eventual consistency",
            "Testing: covering domain rules and event handlers with automated tests",
            "Integration lessons: API contracts, zero-based vs. one-based pagination, cross-origin requests and service startup order",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["Generative AI", "Receipt scanning", "Expense analytics"],
        images: [GASTOS3, GASTOS1, GASTOS2],
        coverImage: GASTOS3,
    },
    {
        id: 1,
        name: "Rock, paper, scissors game",
        description:
            "Rock-paper-scissors game with computer vision, backend developed in Nest.js and frontend in React. It features login and authentication, guest play, and a results dashboard. All games are stored for statistics. Video processing from the webcam is handled through a Python API.",
        features: [
            "Recognises rock, paper or scissors from the webcam in real time through a Python vision API",
            "Login and authentication, plus guest play",
            "Results dashboard with statistics from every stored game",
        ],
        problem:
            "Shows how people can control an application with hand gestures alone, using an ordinary webcam. The same idea can be applied to touch-free kiosks, accessible interfaces and interactive learning.",
        learnings:
            "How to connect a real-time vision model to a complete web product, from the webcam and the recognition API to user accounts, stored games and statistics.",
        status: "completed",
        githubUrl: RPS_REPO,
        topics: ["Computer vision", "Gesture control", "Game"],
        images: [RPS1, RPS2, RPS3, RPS4, RPS5, RPS6, RPS7],
        coverImage: RPS3,
    },
    {
        id: 2,
        name: "Personnel monitoring",
        description:
            "An automated system that uses computer vision to detect and count people in cleaning rooms. It includes advanced visualizations such as heat maps and a staff performance evaluation module, considering attendance, productivity, operational efficiency, and employee retention, centralizing the information on an analytics platform.",
        features: [
            "Detects and counts people in cleaning rooms with computer vision",
            "Heat map visualizations",
            "Staff performance evaluation: attendance, productivity, operational efficiency and retention",
            "All information centralized on an analytics platform",
        ],
        problem:
            "Counting people and assessing performance by hand is slow and hard to keep consistent. This project gives supervisors objective data on how rooms are used, so they can plan shifts and spot inefficiencies.",
        learnings:
            "How to turn raw video into information people can act on, going from detecting a person to heat maps and performance indicators.",
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["Computer vision", "Heat maps", "Performance analytics"],
        images: [PERSONAL1, PERSONAL2, PERSONAL3, PERSONAL4],
        coverImage: PERSONAL1,
    },
    {
        id: 3,
        name: "Object counting on the production line",
        description:
            "A computer vision application designed to detect and track objects on a production line, counting each unit that crosses a virtual counting line. The system ensures reliable, real-time production tracking.",
        features: [
            "Detects and tracks objects on the production line",
            "Counts each unit that crosses a virtual counting line",
            "Reliable, real-time production tracking",
        ],
        problem:
            "Manual counting on a production line leads to errors and late reports. Automatic counting helps keep production figures up to date and makes discrepancies easier to catch early.",
        learnings:
            "How object tracking differs from simple detection: each unit has to be followed from frame to frame so that it is counted once, at the moment it crosses the line.",
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["Computer vision", "Object tracking", "Production"],
        images: [CONTADOR1, CONTADOR2, CONTADOR3],
        coverImage: CONTADOR1,
    },
    {
        id: 7,
        name: "Kafka Shop: Event-Driven E-Commerce",
        description:
        "A full-stack e-commerce order system built with four microservices (orders, inventory, payments and notifications) that communicate with each other through events. Customers browse a catalog, fill a cart, pay with a simulated card and watch their order progress live in the storefront.",
        features: [
            "Choreographed saga: each order moves through stock reservation, payment and confirmation with no central orchestrator",
            "Automatic compensation: if a payment fails, the reserved stock is released and the order is cancelled with a specific reason",
            "Duplicate-safe processing: repeated events don't reserve stock or charge an order twice",
            "Live order tracking: events are forwarded to the browser in real time, with history replay for clients that join late",
            "Database per service: orders, inventory and payments each own their database and migrations",
            "Shared event contracts: typed, validated events in a common envelope, keyed by order ID to preserve ordering within each topic",
            "Simulated payments: test cards reproduce approved, declined, insufficient-funds and expired scenarios",
            "Optional chat alerts when an order is confirmed or cancelled",
            "Containerized backend: services and infrastructure start with a single command",
        ],
        problem:
        "Placing an order involves saving it, reserving stock and charging the customer. When each step belongs to a different service with its own database, a single transaction can't cover them all, and a failure halfway through can leave stock locked or an order in limbo. Kafka Shop addresses this with a saga: each service completes its own local transaction and publishes an event, and failures trigger compensating actions that bring the system back to a consistent state. The customer sees the progress and the final result in real time.",
        learnings: [
            "Designing event-driven microservices with topics, message keys and consumer groups",
            "Keeping data consistent across services with sagas and compensation instead of distributed transactions",
            "Handling duplicate events safely",
            "Defining and validating event contracts shared between services",
            "Bridging backend events to a live user interface",
            "Structuring a monorepo with shared libraries and versioned migrations",
            "Working spec-first, with every feature defined and approved before coding",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["E-commerce", "Event-driven", "Live tracking"],
        images: [KAFKA1, KAFKA2, KAFKA3, KAFKA4, KAFKA5, KAFKA6],
        coverImage: KAFKA1,
    },
    {
        id: 4,
        name: "Contextual chatbots and general virtual assistant",
        description:
            "A suite of chatbots designed to assist users in accessing information displayed on screen, providing contextual answers based on the displayed data. It also includes a general virtual assistant capable of answering broader questions, facilitating interaction with the system and enhancing the user experience.",
        features: [
            "Chatbots that answer questions about the data shown on screen",
            "General virtual assistant for broader questions about the system",
        ],
        problem:
            "Screens full of data can be hard to interpret, and finding an answer often means asking someone else. The chatbots let users ask in their own words and get an answer about what they are looking at.",
        learnings:
            "How giving an assistant the right context makes its answers more useful, and when a focused chatbot works better than a general one.",
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        topics: ["Generative AI", "Chatbots", "Virtual assistant"],
        images: [BOT1],
        coverImage: BOT1,
    },
];

export const findProject = (id: string | undefined): Project | undefined =>
    projects.find((project) => String(project.id) === id);

/** Previous and next project, wrapping around the list. */
export const getAdjacentProjects = (project: Project): { previous: Project; next: Project } => {
    const index = projects.findIndex((p) => p.id === project.id);
    const total = projects.length;
    return {
        previous: projects[(index - 1 + total) % total],
        next: projects[(index + 1) % total],
    };
};
