import './Stats.css';

const stats = [
  { val: 500, unit: '+', label: 'Active Clients'        },
  { val: 50,  unit: '+', label: 'Product Variants'      },
  { val: 12,  unit: '+', label: 'Years in Business'     },
  { val: 100, unit: '%', label: 'Customized Solutions'  },
];

export default function Stats() {
  return (
    <section id="stats">
      <div className="stats-row">
        {stats.map((s, i) => (
          <div key={s.label} className={`stat rv d${i + 1}`}>
            <div className="stat-n">
              <span className="cu" data-t={s.val}>0</span>
              <span className="stat-u">{s.unit}</span>
            </div>
            <div className="stat-l">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
