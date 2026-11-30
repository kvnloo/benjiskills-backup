import { Bar, Collapse, Field, Stage, Text, Window, type Act } from "../../kit";
import "./before.css";

// The "before" beat of the T3 Code app cards film, built from stageshow's ai-chat gold.
// Beats: the request is typed and sent; Thinking; four tool calls land one by one as
// raw server names; the agent is still thinking. Plays once; the still is the problem.
//
// Real strings: the request and the four tool rows. Everything else is placeholder.

const Q = "Find the Acme invoice in Gmail, price an Uber to SFO, route me there and check PR #128.";
const TOOLS = [
  "Called editor_gmail_63ea3519.search_messages",
  "Called editor_uber_63ea3519.get_price_estimates",
  "Called editor_google_maps_63ea3519.directions",
  "Called editor_github_63ea3519.get_pull_request",
];

type S = { draft: string; sent: boolean; thinking: boolean; tools: number };
const initial: S = { draft: "", sent: false, thinking: false, tools: 0 };
const poster: S = { draft: "", sent: true, thinking: true, tools: TOOLS.length };

async function script(a: Act<S>) {
  await a.wait(500);
  a.mark("type");
  await a.type("draft", Q, { interval: 24 });
  await a.wait(300);
  a.mark("send");
  a.put({ sent: true, draft: "" });
  await a.wait(400);
  a.put({ thinking: true });
  await a.wait(700);
  for (let i = 1; i <= TOOLS.length; i++) {
    a.put({ tools: i });
    await a.wait(650);
  }
  a.mark("hold");
  await a.wait(2400);
}

export default function T3Before() {
  return (
    <Stage width={640} height={420} initial={initial} poster={poster} script={script} play="once" className="ac">
      {(s) => (
        <Window title="T3 Code" className="ac-win">
          <div className="ac-body">
            <div className="ac-thread">
              <div className="ac-turn ac-turn--past">
                <Bar w={180} h={30} r={15} tone={1} className="ac-past-q" />
                <Bar w="86%" h={8} r={4} tone={2} />
                <Bar w="62%" h={8} r={4} tone={2} />
              </div>
              <Collapse open={s.sent} reveal="drop" from="below">
                <div className="ac-q"><Text>{Q}</Text></div>
              </Collapse>
              <Collapse open={s.thinking}>
                <div className="ac-tools">
                  {TOOLS.map((t, i) => (
                    <div key={t} className="ac-tool" data-on={i < s.tools || undefined}>
                      <span className="ac-tool-dot" />
                      {t}
                    </div>
                  ))}
                  <Text className="ac-thinking">Thinking</Text>
                </div>
              </Collapse>
            </div>
            <Field className="ac-composer" value={s.draft} placeholder="Ask anything" focused={!s.sent} />
          </div>
        </Window>
      )}
    </Stage>
  );
}
