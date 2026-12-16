import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MODULES_META, TUTORIALS_META } from '../../data/courseData';
import { extractFormulas } from '../../data/formulaSheet';
import { SearchIcon } from './Icons';
import styles from './SearchModal.module.css';

export interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

interface SearchItem {
  id: string;
  kind: 'Topic' | 'Formula' | 'Tutorial' | 'Practice';
  title: string;
  subtitle: string;
  searchText: string;
  path: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const indexItems = useMemo<SearchItem[]>(() => {
    const items: SearchItem[] = [];

    for (const mod of MODULES_META) {
      for (const topic of mod.topics) {
        items.push({
          id: `topic-${topic.id}`,
          kind: 'Topic',
          title: topic.title,
          subtitle: `Module ${mod.number}: ${mod.title}`,
          searchText: `${topic.title} ${mod.title} ${topic.coCode}`.toLowerCase(),
          path: `/module/${mod.id}/topic/${topic.id}`,
        });

        for (const block of topic.blocks) {
          if (block.type === 'practice') {
            for (const p of block.problems) {
              const snippet = p.question.replace(/\s+/g, ' ').slice(0, 90);
              items.push({
                id: `prac-${p.id}`,
                kind: 'Practice',
                title: snippet,
                subtitle: `Module ${mod.number} · ${topic.title} (${p.difficulty})`,
                searchText: `${p.question} ${topic.title} ${p.difficulty}`.toLowerCase(),
                path: '/practice',
              });
            }
          }
        }
      }
    }

    for (const f of extractFormulas(MODULES_META)) {
      items.push({
        id: `formula-${f.id}`,
        kind: 'Formula',
        title: f.name,
        subtitle: `Module ${f.moduleNumber} · ${f.topicTitle}`,
        searchText: `${f.name} ${f.whenToUse} ${f.topicTitle} ${f.latex}`.toLowerCase(),
        path: '/formula-sheet',
      });
    }

    for (const t of TUTORIALS_META) {
      items.push({
        id: `tut-${t.id}`,
        kind: 'Tutorial',
        title: `Tutorial ${t.number}: ${t.title}`,
        subtitle: t.aim.slice(0, 80),
        searchText: `${t.title} ${t.aim}`.toLowerCase(),
        path: `/tutorial/${t.id}`,
      });
    }

    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return indexItems.slice(0, 12);
    return indexItems.filter((item) => item.searchText.includes(q)).slice(0, 20);
  }, [indexItems, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const selectItem = (item: SearchItem) => {
    navigate(item.path);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (results.length > 0 ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (results.length > 0 ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      selectItem(results[activeIndex]);
    }
  };

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Search course content"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={handleKeyDown}
    >
      <div className={styles.modal}>
        <div className={styles.inputRow}>
          <SearchIcon size={18} />
          <input
            ref={inputRef}
            type="search"
            className={styles.input}
            placeholder="Search topics, formulas, tutorials, practice..."
            aria-label="Search topics, formulas, tutorials, and practice problems"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className={styles.escBtn} onClick={onClose}>
            Esc
          </button>
        </div>

        <div className={styles.results} role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <div className={styles.empty}>No results found for "{query}".</div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`${styles.item} ${idx === activeIndex ? styles.itemActive : ''}`}
                onClick={() => selectItem(item)}
                onMouseEnter={() => setActiveIndex(idx)}
              >
                <div className={styles.itemText}>
                  <div className={styles.itemTitle}>{item.title}</div>
                  <div className={styles.itemSub}>{item.subtitle}</div>
                </div>
                <span className={styles.badge}>{item.kind}</span>
              </button>
            ))
          )}
        </div>

        <div className={styles.footer}>
          <span>↑↓ to navigate · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
