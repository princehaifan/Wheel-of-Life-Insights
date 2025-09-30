import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface ChartData {
    subject: string;
    score: number;
    fullMark: number;
}

interface RadarChartComponentProps {
    data: ChartData[];
}

const RadarChartComponent: React.FC<RadarChartComponentProps> = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height={400}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <defs>
                    <radialGradient id="radarGradient" cx="0.5" cy="0.5" r="0.7">
                        <stop offset="0%" stopColor="hsl(200, 80%, 50%)" stopOpacity="0.5"/>
                        <stop offset="100%" stopColor="hsl(160, 70%, 40%)" stopOpacity="0.2"/>
                    </radialGradient>
                </defs>
                <PolarGrid stroke="rgba(255, 255, 255, 0.2)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#cbd5e1', fontSize: 14 }} />
                <PolarRadiusAxis angle={30} domain={[0, 10]} tick={{ fill: 'transparent' }} />
                <Radar 
                    name="Satisfaction" 
                    dataKey="score" 
                    stroke="hsl(180, 80%, 60%)" 
                    fill="url(#radarGradient)"
                    fillOpacity={0.8} 
                    strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(30, 41, 59, 0.8)',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    borderRadius: '0.75rem',
                    color: '#f1f5f9'
                  }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
            </RadarChart>
        </ResponsiveContainer>
    );
};

export default RadarChartComponent;
