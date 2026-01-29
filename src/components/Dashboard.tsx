import React from 'react';
import { monthlyTrendData, nationalityData, KPIS } from '../data/mockData';
import VisitorTrendChart from './VisitorTrendChart';
import NationalityChart from './NationalityChart';
import { Users, Globe, Calendar } from 'lucide-react';

const Dashboard: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 p-8 pb-20">

            {/* Header */}
            <header className="mb-10 text-center">
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-2">
                    2019 Foreign Visitor Insights
                </h1>
                <p className="text-slate-400">대한민국 외국인 방문객 통계 분석 대시보드</p>
            </header>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-7xl mx-auto">
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg flex items-center">
                    <div className="p-4 bg-blue-500/20 rounded-full mr-4 text-blue-400">
                        <Users size={32} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-400 mb-1">총 방문객 수</p>
                        <p className="text-2xl font-bold">{KPIS.totalVisitors}</p>
                    </div>
                </div>

                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg flex items-center">
                    <div className="p-4 bg-emerald-500/20 rounded-full mr-4 text-emerald-400">
                        <Globe size={32} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-400 mb-1">최다 방문 국적</p>
                        <p className="text-2xl font-bold">{KPIS.topNationality}</p>
                    </div>
                </div>

                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg flex items-center">
                    <div className="p-4 bg-purple-500/20 rounded-full mr-4 text-purple-400">
                        <Calendar size={32} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-400 mb-1">방문 피크 시즌</p>
                        <p className="text-2xl font-bold">{KPIS.peakMonth}</p>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
                <VisitorTrendChart data={monthlyTrendData} />
                <NationalityChart data={nationalityData} />
            </div>

            {/* Footer */}
            <footer className="mt-20 text-center text-slate-500 text-sm">
                <p>Data Source: 문화빅데이터 플랫폼 (2019 Visitor Statistics)</p>
                <p className="mt-2 text-xs opacity-50">Powered by Antigravity Agent</p>
            </footer>
        </div>
    );
};

export default Dashboard;
