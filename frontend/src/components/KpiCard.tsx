import React from 'react'

type Props = { title:string, value:string | number, badge?:string }

export default function KpiCard({title,value,badge}:Props){
  return (
    <div className="card kpi-card">
      <div className="kpi-inner">
        <div>
          <div className="muted">{title}</div>
          <div className="value-large">{value}</div>
        </div>
        {badge && <div className="kpi-badge">{badge}</div>}
      </div>
    </div>
  )
}
