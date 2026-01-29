export interface MonthlyStats {
    month: string;
    visitors: number;
}

export interface NationalityStats {
    country: string;
    visitors: number;
    percentage: number;
}

// 2019 Total: ~17.5 Million (Simulated)
export const monthlyTrendData: MonthlyStats[] = [
    { month: '1월', visitors: 1104803 },
    { month: '2월', visitors: 1201982 },
    { month: '3월', visitors: 1535641 },
    { month: '4월', visitors: 1635061 },
    { month: '5월', visitors: 1485684 },
    { month: '6월', visitors: 1476218 },
    { month: '7월', visitors: 1448067 },
    { month: '8월', visitors: 1586229 },
    { month: '9월', visitors: 1459664 },
    { month: '10월', visitors: 1665311 }, // Peak season (Autumn)
    { month: '11월', visitors: 1456431 },
    { month: '12월', visitors: 1453256 },
];

export const nationalityData: NationalityStats[] = [
    { country: '중국', visitors: 6023021, percentage: 34.4 },
    { country: '일본', visitors: 3271706, percentage: 18.7 },
    { country: '대만', visitors: 1260493, percentage: 7.2 },
    { country: '미국', visitors: 1044038, percentage: 6.0 },
    { country: '홍콩', visitors: 694934, percentage: 4.0 },
    { country: '태국', visitors: 571610, percentage: 3.3 },
    { country: '베트남', visitors: 553731, percentage: 3.2 },
    { country: '필리핀', visitors: 503867, percentage: 2.9 },
    { country: '러시아', visitors: 343057, percentage: 2.0 },
    { country: '말레이시아', visitors: 408590, percentage: 2.3 },
];

export const KPIS = {
    totalVisitors: '17,502,756',
    topNationality: '중국 (34.4%)',
    peakMonth: '10월 (166만명)',
};
