export function JsonRenderer({ data }: { data: any }) {
  const renderValue = (val: any): React.ReactNode => {
    if (val === null) return <span style={{ color: 'var(--json-value)' }}>null</span>;
    if (typeof val === 'boolean') return <span style={{ color: 'var(--json-value)' }}>{val.toString()}</span>;
    if (typeof val === 'number') return <span style={{ color: 'var(--json-value)' }}>{val}</span>;
    if (typeof val === 'string') return <span style={{ color: 'var(--json-value)' }}>"{val}"</span>;
    
    if (Array.isArray(val)) {
      if (val.length === 0) return <span>[]</span>;
      return (
        <span>
          [
          <div className="pl-4 border-l border-text/[0.06] ml-2 my-1">
            {val.map((item, i) => (
              <div key={i}>
                {renderValue(item)}
                {i < val.length - 1 ? ',' : ''}
              </div>
            ))}
          </div>
          ]
        </span>
      );
    }
    
    if (typeof val === 'object') {
      const entries = Object.entries(val);
      if (entries.length === 0) return <span>{`{}`}</span>;
      return (
        <span>
          {`{`}
          <div className="pl-4 border-l border-text/[0.06] ml-2 my-1">
            {entries.map(([k, v], i) => (
              <div key={k}>
                <span style={{ color: 'rgb(236 230 218 / 0.55)' }}>"{k}"</span>: {renderValue(v)}
                {i < entries.length - 1 ? ',' : ''}
              </div>
            ))}
          </div>
          {`}`}
        </span>
      );
    }
    return <span>{String(val)}</span>;
  };

  return (
    <pre className="text-[11px] leading-relaxed">
      {renderValue(data)}
    </pre>
  );
}
