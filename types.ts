export type CategoryKey = string;

export type CategoryGroup = string;

export interface Category {
    key: CategoryKey;
    label: string;
    group: CategoryGroup;
    color: string; // e.g. 'hsl(160, 70%, 55%)' or '#a4ffde'
}