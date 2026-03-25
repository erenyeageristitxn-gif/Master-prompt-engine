import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { TOPICS } from '../data/topics';

export function TopicSelector() {
  const { category, setCategory, topic, setTopic, randomizeTopic } = useApp();
  
  const categories = useMemo(() => ['', ...Object.keys(TOPICS)], []);
  
  const topics = useMemo(() => {
    if (category && TOPICS[category]) {
      return TOPICS[category];
    }
    return Object.values(TOPICS).flat().sort((a, b) => a.localeCompare(b));
  }, [category]);
  
  return (
    <section className="space-y-2">
      <label className="section-label">Topic</label>
      <div className="glass-card p-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr_auto] gap-3 items-end">
          <div className="space-y-2">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="select-field"
            >
              <option value="">All Categories</option>
              {categories.filter(c => c).map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              Topic
            </label>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="select-field"
            >
              {topics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <button
            onClick={randomizeTopic}
            className="btn-secondary h-[42px] px-4"
            title="Random Topic"
          >
            🎲
          </button>
        </div>
      </div>
    </section>
  );
}
