'use client';

import { useCallback, useMemo } from "react";
import workflow from "../data/youtube-workflow.json";

export default function Page() {
  const workflowJson = useMemo(() => JSON.stringify(workflow, null, 2), []);

  const downloadWorkflow = useCallback(() => {
    const blob = new Blob([workflowJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "youtube-end-to-end-automation.json";
    link.click();
    URL.revokeObjectURL(url);
  }, [workflowJson]);

  const copyWorkflow = useCallback(async () => {
    await navigator.clipboard.writeText(workflowJson);
  }, [workflowJson]);

  return (
    <main>
      <h1>YouTube Automation Workflow for n8n</h1>
      <p>
        Import the JSON below directly into n8n to spin up a complete YouTube automation pipeline. It
        covers research, script generation, video rendering with Shotstack, upload, messaging, and
        content calendar updates.
      </p>

      <section>
        <h2>How to Use</h2>
        <p>
          1. Download the workflow JSON and import it in n8n ({`Workflows > Import from file`}).
        </p>
        <p>
          2. Create credentials for YouTube (OAuth2), OpenAI, Slack, Notion, and Shotstack. Map each
          node to the matching credential.
        </p>
        <p>
          3. Fill the placeholder IDs and configure environment variables referenced in the workflow
          (e.g. <code>YOUTUBE_API_KEY</code>, <code>SHOTSTACK_API_KEY</code>).
        </p>
        <p>
          4. Test-run from the Cron trigger, verify the payloads, then activate the workflow to publish
          on schedule.
        </p>
      </section>

      <section>
        <h2>Automation Highlights</h2>
        <p>
          The automation fetches trending topics aligned with your channel persona, synthesizes a
          high-retention script and metadata, renders a video via Shotstack, uploads it to YouTube,
          ping Slack, and logs everything in Notion.
        </p>
      </section>

      <section>
        <h2>Workflow JSON</h2>
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <button onClick={downloadWorkflow}>Download JSON</button>
          <button onClick={copyWorkflow}>Copy to clipboard</button>
        </div>
        <pre>
          <code>{workflowJson}</code>
        </pre>
      </section>
    </main>
  );
}
