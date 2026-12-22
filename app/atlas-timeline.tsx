'use client';

import {useState, type CSSProperties} from 'react';
import {laneNames,type AtlasItem} from './atlas-data';
import './atlas-timeline.css';

const lanes = [
  ['S', '大事件', 'S'], ['A', '级节点', 'A'],
  ['G', '核心战役', 'To G'], ['C', '核心战役', 'To C'],
  ['store', laneNames.store], ['long', laneNames.long], ['pop', laneNames.pop], ['lab', 'LAB109'],
] as const;

// Positions are in calendar months. The final column covers January 2028.
const months = Array.from({length: 13}, (_, i) => i);
const monthEm = 6.6;
const percent = (n: number) => n / months.length * 100 + '%';

function monthPosition(date: string, inclusiveEnd: boolean) {
  const [year, month, day] = date.split('-').map(Number);
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return (year - 2027) * 12 + month - 1 + (day - (inclusiveEnd ? 0 : 1)) / days;
}

function position(item: AtlasItem) {
  const start = Math.max(0, item.from ? monthPosition(item.from, false) : item.start - 1);
  const end = Math.min(months.length, item.to ? monthPosition(item.to, true) : item.end);
  // Reserve space for the label independently of the actual date range. The
  // rule beneath short events still marks the exact opening and closing days.
  const label = item.short || item.title;
  const em = Array.from(label).reduce((sum, c) => sum + (/[0-9a-z .]/.test(c) ? .65 : 1), .6);
  const width = Math.min(months.length, Math.max(end - start, Math.max(3.85, em) / monthEm));
  const left = Math.max(0, Math.min((start + end - width) / 2, months.length - width));
  return {item, label, start, end, left, width};
}

function layout(items: AtlasItem[]) {
  const ends: number[] = [];
  const slots = items.map(position).filter(slot => slot.end > slot.start)
    .sort((a, b) => a.start - b.start)
    .map(slot => {
      const available = ends.findIndex(end => end <= slot.left + .00001);
      const row = available < 0 ? ends.length : available;
      ends[row] = slot.left + slot.width;
      return {...slot, row};
    });
  return {slots, rows: ends.length};
}

export function AtlasTimeline({items, onOpen, expanded}: {
  items: AtlasItem[];
  onOpen: (item: AtlasItem) => void;
  expanded: boolean;
}) {
  const [active, setActive] = useState<AtlasItem | null>(null);
  const highlight = active && items.includes(active) ? position(active) : null;
  return <div className="atlas-time" data-expanded={expanded} role="region" tabIndex={0}
    aria-label="2027 全年排期，延至 2028 年 1 月" style={{'--at-month': monthEm + 'em'} as CSSProperties}>
    <div className="atlas-time-sheet">
      <div className="atlas-time-head" aria-hidden="true">
        <div className="atlas-time-name">2027</div>
        <div className="atlas-time-scale">
          {months.map(i => <span key={i} data-quarter={Math.floor(i / 3) + 1}
            data-lit={!!highlight && highlight.start < i + 1 && highlight.end > i}>
            {i % 3 === 0 && i < 12 && <b>Q{i / 3 + 1}</b>}
            {i === 12 ? '2028.01' : String(i + 1).padStart(2, '0')}
          </span>)}
        </div>
      </div>
      {lanes.map(([key, name, badge]) => {
        const {slots, rows} = layout(items.filter(item => item.lane === key));
        if (!rows) return null;
        const heading = key === 'A' ? 'A 级节点' : [name, badge].filter(Boolean).join(' ');
        return <div key={key} className="atlas-time-lane" data-lane={key} role="group" aria-label={heading}>
          <div className="atlas-time-name" aria-hidden="true">
            {key === 'A' && <b>{badge}</b>}{name}{badge && key !== 'A' && <b>{badge}</b>}
          </div>
          <div className="atlas-time-track" data-stacked={rows > 1} style={{'--at-rows': rows} as CSSProperties}>
            {slots.map(({item, label, start, end, left, width, row}) => {
              const partnership = item.partner && ['G', 'C', 'long', 'pop'].includes(key)
                ? '拟联动 ' + item.partner : '';
              const caption = [item.title, item.when, partnership].filter(Boolean).join(' · ');
              const dates = expanded && key === 'S' && item.from && item.to
                ? [item.from, item.to].map(d => d.slice(5).replace('-', '.')).join('–') : '';
              const isolated = rows > 1 && slots.every(other => other.item === item ||
                other.left + other.width <= left || other.left >= left + width);
              return <button type="button" key={item.id} className="atlas-time-bar"
                data-quarter={key === 'lab' ? 0 : item.q} aria-label={caption} title={caption}
                style={{left: percent(left), width: percent(width), top: (isolated ? .5 : (row + .5) / rows) * 100 + '%'}}
                onClick={() => onOpen(item)} onMouseEnter={() => setActive(item)} onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(item)} onBlur={() => setActive(null)}>
                <span>{key === 'lab' ? item.title : label}{dates && <small>{dates}</small>}</span>
                <i aria-hidden="true" style={{left: (start - left) / width * 100 + '%', width: (end - start) / width * 100 + '%'}}/>
              </button>;
            })}
          </div>
        </div>;
      })}
      {!items.length && <div className="atlas-time-empty">当前筛选下暂无排期</div>}
    </div>
  </div>;
}
