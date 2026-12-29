import { useState } from "react";
import { BookOpen, History, FileSearch } from "lucide-react";
import s from "./ProductionExamples.module.css";

export function RepairExample() {
  const [history, setHistory] = useState(false);
  return (
    <div className={s.panel}>
      <div className={s.label}>Interactive example · Fictional records</div>
      <h4>Why did the arm stop?</h4>
      <div
        className={s.tabs}
        role="group"
        aria-label="Choose a maintenance source"
      >
        <button aria-pressed={!history} onClick={() => setHistory(false)}>
          <BookOpen /> Manual
        </button>
        <button aria-pressed={history} onClick={() => setHistory(true)}>
          <History /> Repair log
        </button>
      </div>
      <div className={s.factory} aria-live="polite">
        <svg viewBox="0 0 214 196" aria-hidden="true">
          <ellipse
            cx="87"
            cy="172"
            rx="73"
            ry="12"
            fill="#0a0d19"
            opacity=".6"
          />
          <path d="M44 168H118L108 145H54Z" fill="#9ea4b3" />
          <path
            d="M81 145L43 72L143 39L175 88"
            fill="none"
            stroke="#8b452e"
            strokeWidth="35"
            strokeLinejoin="round"
          />
          <path
            d="M81 140L43 67L143 34L175 83"
            fill="none"
            stroke="#ffad69"
            strokeWidth="29"
            strokeLinejoin="round"
          />
          <path
            d="M58 60L125 38M47 91L68 131"
            stroke="#ffe4bc"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M175 82v21m-14 21v-21h28v21"
            stroke="#b7bdcc"
            strokeWidth="9"
            fill="none"
          />
          {[
            [81, 141],
            [43, 67],
            [143, 34],
            [175, 83],
          ].map(([x, y]) => (
            <g key={x}>
              <circle
                cx={x}
                cy={y}
                r={16}
                fill="#343544"
                stroke="#ffcc92"
                strokeWidth="3"
              />
              <circle cx={x} cy={y} r={7} fill="#aaaaba" />
            </g>
          ))}
          <g
            className={s.target}
            style={{
              transform: history
                ? "translate(43px,67px)"
                : "translate(143px,34px)",
            }}
          >
            <circle r="24" fill="#79e2d12e" stroke="#79e2d1" strokeWidth="2" />
            <circle r="6" fill="#79e2d1" />
          </g>
        </svg>
        <div key={String(history)} className={s.answer}>
          <b>
            {history ? "Repair log · Last stop" : "Manual · Position alert"}
          </b>
          {history
            ? "The last time this alert appeared, a technician recorded a loose cable at the elbow."
            : "The controller stops the arm if it loses the position signal. Several joints can trigger the same alert."}
        </div>
      </div>
      <small>
        {history
          ? "The log gives a lead to investigate. It can’t confirm today’s cause."
          : "Switch to the repair log to see what happened last time."}
      </small>
    </div>
  );
}

const records = [
  ["Design review", "Engineering", "12"],
  ["Test report", "Quality", "18"],
  ["Release notes", "Operations", "24"],
];
export function LibraryExample() {
  const [row, setRow] = useState(1);
  const [record, owner, page] = records[row];
  return (
    <div className={s.panel + " " + s.library}>
      <div className={s.label}>Interactive example · Fictional document</div>
      <h4>Who signs off each document?</h4>
      <div className={s.tabs} role="group" aria-label="Find a document owner">
        {records.map(([name], i) => (
          <button key={name} aria-pressed={row === i} onClick={() => setRow(i)}>
            {name}
          </button>
        ))}
      </div>
      <div className={s.paper}>
        <div>
          <b>Approval register</b>
          <span>Page 07</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Row</th>
              <th>Document</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {records.map(([name, team, num], i) => (
              <tr key={name} data-match={row === i}>
                <td>{num}</td>
                <th scope="row">{name}</th>
                <td>{team}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <small aria-live="polite">
        <FileSearch size={18} aria-hidden />
        {owner} signs off on {record.toLowerCase()} · Page 7, row {page}
      </small>
    </div>
  );
}
