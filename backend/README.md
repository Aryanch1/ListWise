# ListWise backend

Spring Boot 3.3.5 service for ListWise. It builds a complete shopping list, grouped by aisle, from a plain description.

## Endpoints

- `GET /api/health` → `{ "status": "ok", "app": "listwise" }`
- `POST /api/build-list` with `{ "description": "taco night for 4", "people": 4 }` → `{ items: [{ name, aisle, qty, unit, price }], note, source, total }`

`source` is `"live"` when Gemini answers and `"demo"` when the rule-based demo builder answers. The app labels the result the same way, so demo output is never presented as live AI.

## AI

Gemini `gemini-3.5-flash-lite` via the OpenAI-compatible endpoint (`https://generativelanguage.googleapis.com/v1beta/openai/`). The key comes from the `GEMINI_API_KEY` environment variable only — server side, never in code, the repo, or the app. With no key set, every request is answered by the demo builder (`ListBuilder`), which mirrors the on-device builder in the app (`lib/logic.ts`): fixed catalogues for taco night, weekly basics, pasta night, breakfast, salad and cleaning, quantities scaled by people (clamped 1 to 12), estimated line prices, and a basics fallback for unknown descriptions.

## Run

```bash
./mvnw test
./mvnw package
GEMINI_API_KEY=your-key java -jar target/listwise-backend-1.0.0.jar
```

## VM notes (this sandbox only)

- Prefix Maven calls with `JAVA_HOME=/home/hatch/tools/jdk-17.0.21+9` — the default `java` here is JRE-only and the compiler plugin fails with "release version 17 not supported".
- Pass `-Dmaven.repo.local=/home/hatch/.m2/repository` and run offline (`-o`) — this shell runs as root, so the wrapper would otherwise look in `/root/.m2`. The Maven 3.9.9 distribution zip is pre-seeded in both homes. On a normal machine none of this is needed.
