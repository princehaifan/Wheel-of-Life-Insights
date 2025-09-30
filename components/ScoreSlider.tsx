import React from 'react';
import { Category } from '../types';

interface ScoreSliderProps {
    category: Category;
    value: number;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const ScoreSlider: React.FC<ScoreSliderProps> = ({ category, value, onChange }) => {
    const { label, color } = category;

    return (
        <div>
            <div className="flex justify-between items-center mb-1">
                <label className="font-medium text-slate-300">{label}</label>
                <span className={`font-bold text-lg text-[${color}]`}>{value}</span>
            </div>
            <input
                type="range"
                min="1"
                max="10"
                value={value}
                onChange={onChange}
                className={`w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[${color}]`}
                aria-label={`${label} score`}
            />
        </div>
    );
};

export default ScoreSlider;