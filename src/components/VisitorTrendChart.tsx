import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import type { MonthlyStats } from '../data/mockData';

interface Props {
    data: MonthlyStats[];
}

const VisitorTrendChart: React.FC<Props> = ({ data }) => {
    return (
        <div className="w-full h-[400px] p-4 bg-slate-800 rounded-xl shadow-lg border border-slate-700">
            <h3 className="text-xl font-bold mb-4 text-slate-100 flex items-center">
                <span className="w-2 h-8 bg-blue-500 mr-2 rounded-full"></span>
                월별 방문객 추이 (2019)
            </h3>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={data}
                    margin={{
                        top: 10,
                        right: 30,
                        left: 0,
                        bottom: 0,
                    }}
                >
                    <defs>
                        <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#475569" vertical={false} />
                    <XAxis
                        dataKey="month"
                        stroke="#cbd5e1"
                        tickMargin={10}
                        tickLine={false}
                    />
                    <YAxis
                        stroke="#cbd5e1"
                        tickFormatter={(value) => `${(value / 10000).toFixed(0)}만`}
                        tickLine={false}
                        axisLine={false}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }}
                        itemStyle={{ color: '#60a5fa' }}
                        formatter={(value: number | undefined) => [value ? value.toLocaleString() + '명' : '0명', '방문객']}
                        labelStyle={{ color: '#94a3b8' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="visitors"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorVisitors)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default VisitorTrendChart;
