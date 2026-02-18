INDUSTRIES = [
    {
        "id": "zoho",
        "label": "Zoho Engineer & Architect",
        "icon": "☁️",
        "color": "text-yellow-400",
        "desc": "Agentic Tools for Deluge, Catalyst & Multi-Tenant Mgmt",
    },
    {
        "id": "fintech",
        "label": "FinTech & Banking",
        "icon": "💰",
        "color": "text-emerald-400",
        "desc": "High-frequency trading, Fraud detection",
    },
    {
        "id": "health",
        "label": "Healthcare & BioTech",
        "icon": "❤️",
        "color": "text-rose-400",
        "desc": "HIPAA compliance, Triage systems",
    },
    {
        "id": "retail",
        "label": "E-Commerce & Retail",
        "icon": "🛍️",
        "color": "text-blue-400",
        "desc": "Personalization, Inventory swarms",
    },
    {
        "id": "media",
        "label": "Media & Entertainment",
        "icon": "🎬",
        "color": "text-purple-400",
        "desc": "GenAI content, Rights management",
    },
    {
        "id": "legal",
        "label": "Legal & Compliance",
        "icon": "⚖️",
        "color": "text-amber-400",
        "desc": "Contract analysis, Discovery agents",
    },
]

CURRICULUM = [
    {
        "year": 1,
        "title": "The Builder Phase: Foundations & Frameworks",
        "goal": "Master Role-Based Collaboration (CrewAI) & Deterministic Orchestration (Google ADK)",
        "phases": [
            {
                "id": "p1",
                "title": "Phase 1: The 'Brain' & ADK Primitives",
                "duration": "Months 1–3",
                "tech": ["Python AsyncIO", "Google ADK v1.25+", "Zoho Catalyst"],
                "items": [
                    {
                        "id": "asyncio",
                        "label": "Master Python AsyncIO for non-blocking agent loops",
                        "explainer": {
                            "concept": "Asynchronous Input/Output (AsyncIO)",
                            "whatItIs": "A Python design pattern that allows a program to handle multiple tasks concurrently without waiting for one to finish before starting another.",
                            "whyItMatters": "AI Agents spend 90% of their time waiting—waiting for the LLM to generate tokens, waiting for a Zoho CRM API response, or waiting for a database query.",
                            "zohoContext": "Zoho APIs have strict rate limits. AsyncIO allows you to implement 'semaphores' to throttle requests intelligently across multiple tenants.",
                            "resources": [
                                {
                                    "title": "Python AsyncIO Official Docs",
                                    "url": "https://docs.python.org/3/library/asyncio.html",
                                },
                                {
                                    "title": "Real Python: AsyncIO Guide",
                                    "url": "https://realpython.com/async-io-python/",
                                },
                                {
                                    "title": "Google ADK Async Patterns",
                                    "url": "https://google.github.io/adk-python/",
                                },
                            ],
                        },
                    },
                    {
                        "id": "workflow_agents",
                        "label": "Build 'Workflow Agents' (Sequential, Loop, Parallel)",
                        "explainer": {
                            "concept": "Deterministic Workflow Orchestration",
                            "whatItIs": "Using code-defined logic to control agent behavior instead of letting the LLM decide everything.",
                            "whyItMatters": "LLMs are probabilistic (they guess). Business processes are deterministic (they must follow rules).",
                            "zohoContext": "For a Zoho migration script, you need a strict sequence: 1. Fetch Data, 2. Validate Schema, 3. Push to CRM.",
                            "resources": [
                                {
                                    "title": "Google ADK Workflow Agents",
                                    "url": "https://google.github.io/adk-python/agents/workflow-agents/",
                                }
                            ],
                        },
                    },
                    {
                        "id": "catalyst_deploy",
                        "label": "Deploy Python ADK agents to Zoho Catalyst Serverless",
                        "explainer": {
                            "concept": "Serverless Agent Hosting",
                            "whatItIs": "Running your AI agent code on Zoho Catalyst's Advanced I/O (Python) functions instead of managing your own servers.",
                            "whyItMatters": "Agents need to run 24/7 or wake up on demand. Catalyst handles the scaling, security, and authentication for you.",
                            "zohoContext": "Catalyst functions have a 15-minute timeout. You need to architect your agent to handle long-running reasoning loops within this constraint.",
                            "resources": [
                                {
                                    "title": "Zoho Catalyst Python Support",
                                    "url": "https://docs.catalyst.zoho.com/en/serverless/python/getting-started/",
                                },
                                {
                                    "title": "Deploying ADK to Cloud Run (Similar to Catalyst)",
                                    "url": "https://codelabs.developers.google.com/codelabs/adk-cloud-run",
                                },
                            ],
                        },
                    },
                    {
                        "id": "vibe_coding",
                        "label": "Implement 'Vibe Coding' workflows (LLM-assisted dev)",
                        "explainer": {
                            "concept": "LLM-Assisted Development",
                            "whatItIs": "A coding philosophy where you act as the 'Architect' and use an LLM (like Claude 3.7 or Gemini 1.5 Pro) as the 'Junior Developer'.",
                            "whyItMatters": "Agentic frameworks like ADK have complex boilerplate. Writing it manually is slow.",
                            "zohoContext": "Use this to rapidly generate Deluge scripts. Paste the Deluge documentation into your LLM's context window.",
                            "resources": [
                                {
                                    "title": "Andrej Karpathy on 'Software 2.0'",
                                    "url": "https://karpathy.medium.com/software-2-0-a64152b37c35",
                                }
                            ],
                        },
                    },
                ],
                "projectTemplate": {
                    "title": "The Deterministic Router",
                    "desc": "Build a SequentialAgent pipeline using ADK v1.25 that routes user intent to specific sub-agents without hallucination.",
                    "industryAdaptation": {
                        "zoho": "Build the backend for a 'Deluge IDE Extension'. Use an ADK SequentialAgent to: 1. Ingest code from your browser extension, 2. Run a strict static analysis tool (detect API limit violations), 3. Route complex refactoring to a 'Senior Dev' sub-agent.",
                        "fintech": "Create a 'Transaction Router' that strictly routes wire transfers >$10k to a Human-in-the-Loop agent and small transfers to an Auto-Approve agent.",
                        "health": "Create a 'Triage Bot' that uses strict medical protocols (SequentialAgent) to route emergency keywords to a live doctor API immediately.",
                        "default": "Create a strict, deterministic routing agent for high-compliance tasks.",
                    },
                },
            },
            {
                "id": "p2",
                "title": "Phase 2: The Agentic Pivot – CrewAI",
                "duration": "Months 4–6",
                "tech": ["CrewAI Enterprise", "CrewAI Flows", "Deluge Scripting"],
                "items": [
                    {
                        "id": "crew_roles",
                        "label": "Define Agents with Backstory, Goal, and Role",
                        "explainer": {
                            "concept": "Role-Based Agent Design",
                            "whatItIs": "Assigning a specific persona and narrow responsibility to an agent.",
                            "whyItMatters": "Specialization reduces hallucinations. A 'Reviewer' agent explicitly told to look for errors will find bugs that a generalist agent might ignore.",
                            "zohoContext": "In a Zoho implementation, define a 'Schema Architect' (knows CRM relationships) and a 'Deluge Scripter' (knows syntax).",
                            "resources": [
                                {
                                    "title": "CrewAI Agent Core Concepts",
                                    "url": "https://docs.crewai.com/core-concepts/Agents/",
                                }
                            ],
                        },
                    },
                    {
                        "id": "crew_flows",
                        "label": "Implement 'Flows' for event-driven state management",
                        "explainer": {
                            "concept": "Event-Driven Flows",
                            "whatItIs": "CrewAI Flows allow you to chain crews together. When Crew A finishes (e.g., 'Research'), it triggers Crew B (e.g., 'Development').",
                            "whyItMatters": "Real-world tasks are multistage. Flows allow you to manage the state (data) passing between these stages robustly.",
                            "zohoContext": "Trigger a Flow when a 'Deal' is closed in CRM. Stage 1: Verification Crew checks contract. Stage 2: Onboarding Crew provisions accounts. Stage 3: Finance Crew generates invoice.",
                            "resources": [
                                {
                                    "title": "CrewAI Flows Documentation",
                                    "url": "https://docs.crewai.com/core-concepts/Flows/",
                                }
                            ],
                        },
                    },
                    {
                        "id": "deluge_crew",
                        "label": "Build a Crew that generates and validates Deluge code",
                        "explainer": {
                            "concept": "Code Generation Swarm",
                            "whatItIs": "A multi-agent system designed to write code. One agent writes the code, another runs a linter/compiler, and a third fixes errors found.",
                            "whyItMatters": "LLMs make syntax errors. A loop where a 'Critic' agent reviews the code against documentation ensures the final output is executable.",
                            "zohoContext": "Deluge has unique quirks (e.g., map manipulation). Your 'Validator Agent' should be prompted with common Deluge pitfalls.",
                            "resources": [],
                        },
                    },
                    {
                        "id": "crew_memory",
                        "label": "Master 'Crew Memory' (Short-term, Long-term, Entity)",
                        "explainer": {
                            "concept": "Agentic Memory Systems",
                            "whatItIs": "Capabilities that allow agents to store and recall information. Short-term is the current chat. Long-term is a database of past learnings.",
                            "whyItMatters": "Memory prevents agents from asking the same questions repeatedly and allows them to learn from past mistakes.",
                            "zohoContext": "Entity Memory is crucial for Zoho. The agent should remember that 'Client Acme Corp' prefers 'Net 45' payment terms.",
                            "resources": [
                                {
                                    "title": "CrewAI Memory System",
                                    "url": "https://docs.crewai.com/core-concepts/Memory/",
                                }
                            ],
                        },
                    },
                ],
                "projectTemplate": {
                    "title": "The Creative Swarm",
                    "desc": "A CrewAI system where a Strategy Agent plans a campaign and delegates execution to specialized worker agents.",
                    "industryAdaptation": {
                        "zoho": "Build a 'Solution Architect Swarm': Input a client email/requirement. Agent A (Analyst) extracts entities. Agent B (Schema Designer) creates the Module/Lookup structure. Agent C (Deluge Expert) generates the automation scripts. Output: A full Technical Design Document (TDD).",
                        "media": "Build a 'Screenplay Swarm': A Showrunner Agent defines the arc, a Dialogue Agent writes scripts, and a Continuity Agent checks for plot holes.",
                        "retail": "Build a 'Trend Hunter Swarm': A Research Agent scrapes TikTok, a Design Agent proposes product concepts, and a Sourcing Agent checks supplier APIs.",
                        "default": "Build a multi-agent creative swarm for complex generation tasks.",
                    },
                },
            },
            {
                "id": "p3",
                "title": "Phase 3: Universal Connectivity (MCP)",
                "duration": "Months 7–9",
                "tech": ["Model Context Protocol (MCP)", "Zoho APIs", "Google ADK"],
                "items": [
                    {
                        "id": "native_mcp",
                        "label": "Implement Native MCP Client in ADK",
                        "explainer": {
                            "concept": "Model Context Protocol Client",
                            "whatItIs": "Code that allows your AI agent to talk to MCP Servers. Think of it as a universal driver for AI tools.",
                            "whyItMatters": "Instead of writing custom API wrappers for every tool, you write one MCP client, and it can connect to thousands of MCP servers.",
                            "zohoContext": "You can write an MCP Client in your ADK agent that connects to a 'Zoho Analytics MCP Server', instantly giving your agent access to all your reports.",
                            "resources": [
                                {
                                    "title": "MCP Quickstart",
                                    "url": "https://modelcontextprotocol.io/quickstart",
                                }
                            ],
                        },
                    },
                    {
                        "id": "custom_mcp",
                        "label": "Build a custom MCP Server for Zoho CRM/Creator",
                        "explainer": {
                            "concept": "MCP Server Development",
                            "whatItIs": "Creating a bridge between a data source (Zoho) and the MCP standard.",
                            "whyItMatters": "Exposes your Zoho data to any AI client (Claude Desktop, your custom agents) in a standardized way.",
                            "zohoContext": "Expose 'Leads' and 'Deals' as MCP Resources. Expose 'UpdateRecord' as an MCP Tool.",
                            "resources": [],
                        },
                    },
                    {
                        "id": "zoho_analytics",
                        "label": "Connect agents to Zoho Analytics via MCP",
                        "explainer": {
                            "concept": "Data Analysis Agents",
                            "whatItIs": "Giving agents read-access to BI data.",
                            "whyItMatters": "Allows agents to answer 'How did sales perform last Q?' by querying the BI tool directly.",
                            "zohoContext": "Use Zoho Analytics API to fetch SQL query results and feed them into the agent's context.",
                            "resources": [],
                        },
                    },
                    {
                        "id": "code_sandbox",
                        "label": "Implement 'Code Execution' sandboxes (Docker/E2B)",
                        "explainer": {
                            "concept": "Secure Code Execution",
                            "whatItIs": "A safe, isolated environment where the agent can write and run code.",
                            "whyItMatters": "LLMs are bad at math but good at writing Python for math. Let them write the script, run it in a sandbox, and get the perfect answer.",
                            "zohoContext": "Use a sandbox to test generated Deluge scripts (via a Deluge runner) or to process large CSV exports from Zoho CRM using Pandas.",
                            "resources": [
                                {"title": "E2B Sandboxes", "url": "https://e2b.dev"}
                            ],
                        },
                    },
                ],
                "projectTemplate": {
                    "title": "The Universal Analyst",
                    "desc": "An agent that connects to a proprietary database via a custom MCP Server and performs analysis using code execution.",
                    "industryAdaptation": {
                        "zoho": "Build a 'Cross-Client Debugger' (MCP Server). Connect it to 3 different Zoho Tenant APIs simultaneously. The Agent can query 'Error Logs' across all clients to find common regression patterns or compare configurations between Sandbox and Prod.",
                        "fintech": "Build an MCP Server exposing a legacy COBOL ledger. The agent queries it via MCP and visualizes trends using a Python sandbox.",
                        "default": "Connect an agent to a proprietary data source using the Model Context Protocol.",
                    },
                },
            },
            {
                "id": "p4",
                "title": "Phase 4: Memory & Personalization",
                "duration": "Months 10–12",
                "tech": ["Vertex AI Memory Bank", "Zoho Vector Store", "Redis"],
                "items": [
                    {
                        "id": "adk_memory",
                        "label": "Implement ADK 'Memory Bank' (Facts vs. Session)",
                        "explainer": {
                            "concept": "Structured Memory",
                            "whatItIs": "Separating raw chat logs (Session) from synthesized facts (Memory Bank).",
                            "whyItMatters": "Prevents context window overflow and allows the agent to 'know' the user.",
                            "zohoContext": "Store 'Client A uses 2-step approval' as a Fact. Store 'Show me the last 5 logs' as Session data.",
                            "resources": [],
                        },
                    },
                    {
                        "id": "mem_extraction",
                        "label": "Configure 'Memory Extraction' for user preferences",
                        "explainer": {
                            "concept": "Memory Extraction",
                            "whatItIs": "Using a background LLM process to read chat logs and extract useful entities.",
                            "whyItMatters": "Automates the learning process. The user shouldn't have to say 'Save this preference'.",
                            "zohoContext": "Extract commonly used Deluge variable names or preferred naming conventions from your coding sessions.",
                            "resources": [],
                        },
                    },
                    {
                        "id": "vector_store",
                        "label": "Integrate with Zoho's native Vector Store (if available) or Redis",
                        "explainer": {
                            "concept": "Vector RAG",
                            "whatItIs": "Storing text as mathematical vectors to find 'semantically similar' concepts later.",
                            "whyItMatters": "The backbone of Long-Term Memory.",
                            "zohoContext": "If Zoho Creator offers vector search, use it. Otherwise, use Redis Stack to store embeddings of your documentation.",
                            "resources": [],
                        },
                    },
                ],
                "projectTemplate": {
                    "title": "The Persistent Concierge",
                    "desc": "An agent that remembers user preferences and facts across distinct sessions using a structured Memory Bank.",
                    "industryAdaptation": {
                        "zoho": "A 'Client Context Vault'. The agent remembers specific architectural quirks for each of your clients (e.g., 'Client X uses a custom function for tax calc, never touch it'). It warns you if your new code conflicts with stored memories.",
                        "health": "A 'Patient Companion' that remembers medication history and side-effect complaints across months of daily check-ins.",
                        "default": "A concierge agent with infinite context window simulation via Memory Bank.",
                    },
                },
            },
        ],
    },
    {
        "year": 2,
        "title": "The Architect Phase: Enterprise Scale & Governance",
        "goal": "Scale to Production with A2A, Observability, and Security",
        "phases": [
            {
                "id": "p5",
                "title": "Phase 5: Interoperability (A2A Protocol)",
                "duration": "Months 13–15",
                "tech": ["Agent-to-Agent Protocol", "Heterogeneous Swarms"],
                "items": [
                    {
                        "id": "a2a_handshake",
                        "label": "Implement A2A Handshakes for agent discovery",
                        "explainer": {
                            "concept": "Agent-to-Agent (A2A) Protocol",
                            "whatItIs": "A standardized protocol where agents perform a 'handshake' to share capabilities and security policies before collaborating.",
                            "whyItMatters": "In a large enterprise, you can't hardcode every connection. A2A allows a 'Manager Agent' to dynamically find a 'Billing Agent'.",
                            "zohoContext": "Enable your 'Support Agent' (Zoho Desk) to discover and negotiate with a 'Sales Agent' (Zoho CRM) to solve a customer issue.",
                            "resources": [
                                {
                                    "title": "Google A2A Overview",
                                    "url": "https://google.github.io/adk-python/a2a/",
                                }
                            ],
                        },
                    },
                    {
                        "id": "adk_crew_bridge",
                        "label": "Connect an ADK Agent to an external CrewAI Agent",
                        "explainer": {
                            "concept": "Framework Interoperability",
                            "whatItIs": "Creating a communication bridge so a deterministic ADK agent can send a task to a creative CrewAI swarm and wait for the result.",
                            "whyItMatters": "Different frameworks for different jobs. ADK is great for rigid business logic; CrewAI is great for creative brainstorming.",
                            "zohoContext": "Your core 'Zoho Architect' (ADK) receives a feature request, then delegates the brainstorming of the solution to a 'Design Crew' (CrewAI).",
                            "resources": [],
                        },
                    },
                ],
                "projectTemplate": {
                    "title": "The Enterprise Supply Chain",
                    "desc": "An ADK agent negotiates with a simulated external Vendor Agent (built in a different framework) using A2A.",
                    "industryAdaptation": {
                        "zoho": "Deploy an 'Environment Sync' system. An agent in your 'Development' environment negotiates with an agent in the 'Production' environment via A2A to validate schema changes before applying them.",
                        "manufacturing": "A 'Procurement Agent' (ADK) negotiates pricing and delivery dates with a 'Supplier Agent' (CrewAI) via A2A protocol.",
                        "default": "Cross-framework agent negotiation system using A2A.",
                    },
                },
            },
            {
                "id": "p6",
                "title": "Phase 6: Production Engineering",
                "duration": "Months 16–18",
                "tech": ["ADK Bidi-Streaming", "Vertex AI Agent Engine"],
                "items": [
                    {
                        "id": "bidi_stream",
                        "label": "Implement Real-time Audio/Video (Bidi-streaming)",
                        "explainer": {
                            "concept": "Multimodal Streaming",
                            "whatItIs": "Processing audio and video streams in real-time with ultra-low latency.",
                            "whyItMatters": "Enables agents that can 'watch' you work and offer help instantly, or hold a natural voice conversation.",
                            "zohoContext": "A 'Real-time Deluge Pair Programmer'. An agent that watches your screen (video input) as you type code in the Zoho IDE and verbally warns you of errors.",
                            "resources": [
                                {
                                    "title": "ADK Bidi-Streaming Guide",
                                    "url": "https://google.github.io/adk-python/streaming/",
                                }
                            ],
                        },
                    }
                ],
                "projectTemplate": {
                    "title": "The Multimodal Operator",
                    "desc": "A low-latency voice agent that can see (video input) and speak (audio output) in real-time while executing tools.",
                    "industryAdaptation": {
                        "zoho": "Build a 'Real-time Deluge Pair Programmer'. An agent that watches your screen (video input) as you type code in the Zoho IDE and verbally warns you of errors.",
                        "manufacturing": "A 'Field Support Agent' that watches video from a technician's camera and verbally guides them through a machine repair.",
                        "default": "Real-time multimodal agent with bidirectional streaming.",
                    },
                },
            },
            {
                "id": "p7",
                "title": "Phase 7: Security & Governance",
                "duration": "Months 19–21",
                "tech": ["Model Armor", "Human-in-the-Loop"],
                "items": [
                    {
                        "id": "tool_auth",
                        "label": "Implement 'Tool Context' authorization checks",
                        "explainer": {
                            "concept": "Zero Trust Tooling",
                            "whatItIs": "Verifying permissions inside every tool call. Not just 'can the agent call this tool?', but 'can THIS user call this tool on THIS record?'.",
                            "whyItMatters": "Prevents 'Prompt Injection' attacks where a hacker tricks the agent into deleting data.",
                            "zohoContext": "Ensure an agent can't delete Zoho CRM records via Deluge unless the authenticated user specifically has the 'System Admin' profile.",
                            "resources": [],
                        },
                    }
                ],
                "projectTemplate": {
                    "title": "The Secure Sentinel",
                    "desc": "An agent that manages sensitive operations, requiring multi-factor HITL approval.",
                    "industryAdaptation": {
                        "zoho": "A 'PII Guardian for Deluge'. An agent that intercepts all 'invokeurl' tasks in your scripts. If it detects potential PII leakage without encryption, it blocks the save.",
                        "fintech": "A 'Treasury Agent' that drafts million-dollar transfers but requires dual-human authorization (Slack + Email) to sign the transaction.",
                        "default": "Secure agent with Human-in-the-Loop protocols.",
                    },
                },
            },
            {
                "id": "p8",
                "title": "Phase 8: Elite Capstone",
                "duration": "Months 22–24",
                "tech": ["Hybrid Architecture", "CrewAI + ADK"],
                "items": [
                    {
                        "id": "hybrid_arch",
                        "label": "Design 'The 0.1% Architecture' (Hybrid)",
                        "explainer": {
                            "concept": "Hybrid Orchestration",
                            "whatItIs": "Combining the best of all frameworks. Using CrewAI for creative planning and ADK for secure, deterministic execution.",
                            "whyItMatters": "The ultimate flexibility and power. You don't have to compromise between creativity and reliability.",
                            "zohoContext": "The 'Autonomous MSP' system. A central brain that manages your entire Zoho consultancy practice autonomously.",
                            "resources": [],
                        },
                    }
                ],
                "projectTemplate": {
                    "title": "The Autonomous Organization",
                    "desc": "Front Office (CrewAI) for research/creative -> Back Office (ADK) for compliance/execution.",
                    "industryAdaptation": {
                        "zoho": "The 'Autonomous Managed Service Provider (MSP)'. A system that monitors 50+ Zoho clients. When an error occurs, an ADK agent triages it. A CrewAI swarm drafts a fix script. The system runs the fix in a sandbox, evaluates it, and requests your approval to deploy.",
                        "fintech": "The 'Hedge Fund 2.0'. CrewAI analysts debate sentiment. ADK Risk Engine executes the trade via MCP. Automated Evals track profit/loss.",
                        "default": "Complete hybrid autonomous organization.",
                    },
                },
            },
        ],
    },
]
