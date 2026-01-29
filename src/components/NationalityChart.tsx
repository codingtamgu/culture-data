import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from 'recharts';
import type { NationalityStats } from '../data/mockData';

interface Props {
    data: NationalityStats[];
}

const COLORS = ['#60a5fa', '#34d399', '#f472b6', '#fbbf24', '#a78bfa', '#2dd4bf', '#fb7185', '#c084fc', '#e879f9', '#a5b4fc'];

const NationalityChart: React.FC<Props> = ({ data }) => {
    return (
        <div className="w-full h-[400px] p-4 bg-slate-800 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-bold mb-4 text-slate-100 flex items-center">
                <span className="w-2 h-8 bg-emerald-500 mr-2 rounded-full"></span>
                국적별 방문객 TOP 10
            </h3>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    layout="vertical"
                    data={data}
                    margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" horizontal={true} vertical={false} />
                    <XAxis type="number" hide />
                    <YAxis
                        dataKey="country"
                        type="category"
                        width={80}
                        stroke="#f1f5f9"
                        tick={{ fontSize: 14 }}
                        tickLine={false}
                        axisLine={false}
                    />
                    <Tooltip
                        cursor={{ fill: '#334155', opacity: 0.4 }}
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                        formatter={(value: number | undefined) => [value ? value.toLocaleString() + '명' : '0명', '방문객']}
                    />
                    <Bar dataKey="visitors" radius={[0, 4, 4, 0]} barSize={24}>
                        {data.map((_entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default NationalityChart;
