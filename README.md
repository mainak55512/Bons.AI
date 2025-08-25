# Bons.AI – ServiceNow AI Chat Assistant (Showcase Project)

Bons.AI is a **prototype ServiceNow AI assistant** that demonstrates how large language models (LLMs) can be integrated into the ServiceNow platform.

It leverages **Groq LLM APIs** (LLaMA 3.3–70B) to summarize tickets, create knowledge articles, and answer queries — all from within the ServiceNow UI.

⚠️ **Disclaimer:**
This is a **showcase/demo project only**.
It is **not intended for production use** and is **not available for end users**.
The purpose is to demonstrate technical feasibility, not to provide a finished application.

---

## What It Demonstrates

* 🔹 AI-powered **ticket summarization** using `/check`
* 🔹 Automatic **Knowledge Article generation** from Problem records (`/createKE`)
* 🔹 Conversational **AI responses** to user queries
* 🔹 Integration of **chat UI** inside ServiceNow
* 🔹 Use of **GlideAjax + Script Includes + Jelly + UI Scripts** to connect ServiceNow with external LLM APIs

---

## Project Components

### 1. Script Include – `ChatMessageSaver`

* Handles message storage and AI responses.
* Demonstrates:

  * Creating a reusable REST client to call Groq API.
  * Using AI to determine table names based on record prefixes (`INC`, `RITM`, `CHG`, `PRB`).
  * Summarizing records and generating draft Knowledge Articles.
  * Routing commands (`/check`, `/createKE`) vs. freeform queries.

### 2. UI Page – `bonsai_chat`

* Showcases a custom **chat interface** built with Jelly, HTML, and CSS.
* Demonstrates pulling chat history from a custom table and updating via GlideAjax.

### 3. UI Script – `bonsai_chat`

* Injects a **chat icon** into the ServiceNow UI header.
* Opens the showcase chat window (`ui_page`) on click.
* Demonstrates compatibility with **UI16** and **Polaris (Next Experience)**.

---

## Setup (for Demo Purposes)

1. Configure a property in ServiceNow with your Groq API key:

   ```
   groq.api.credential = <YOUR_API_KEY>
   ```
2. Create a custom table `u_chat_message` with fields:

   * `u_user` (Reference → sys\_user)
   * `u_message` (String)
   * `u_responsee` (String)
3. Add the provided **Script Include**, **UI Page**, and **UI Script** into your instance.

⚠️ Note: These steps are **only for replicating the demo**. This project should not be deployed to customer-facing environments.

---

## Example Showcase

**Command:** `/check INC0001234`
**Output (AI-generated):**

```
***CURRENT STATUS***
The incident is under active investigation. Login failures reported by multiple users.

***IMPORTANT UPDATES***
Initial troubleshooting performed. Awaiting further diagnostic details.
```

**Command:** `/createKE PRB0005678`
**Output:**

```
Generated KB0001234. Article is in 'Draft' state, please review and publish.
```

---

## Learning Highlights

This project demonstrates how to:

* Connect ServiceNow to external AI APIs securely via **RESTMessageV2**.
* Use **Script Includes** for reusable business logic.
* Build simple chat UIs with **UI Pages + GlideAjax**.
* Extend ServiceNow with modern AI capabilities.

---

## Limitations

* Not production-ready.
* `/createKE` works only on **closed, risk-accepted Problems**.
* Responses are intentionally capped in size for readability.
* Security, scalability, and error handling are minimal, since this is only a **proof of concept**.

---

## License

MIT License – for educational and showcase purposes only.
