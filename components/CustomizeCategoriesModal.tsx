import React, { useState, useEffect } from 'react';
import { Category } from '../types';

interface CustomizeCategoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (categories: Category[]) => void;
  initialCategories: Category[];
}

const CustomizeCategoriesModal: React.FC<CustomizeCategoriesModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialCategories,
}) => {
  const [categories, setCategories] = useState<Category[]>(initialCategories);

  useEffect(() => {
    if (isOpen) {
      setCategories(initialCategories);
    }
  }, [isOpen, initialCategories]);

  if (!isOpen) {
    return null;
  }

  const handleFieldChange = (index: number, field: keyof Category, value: string) => {
    const newCategories = [...categories];
    newCategories[index] = { ...newCategories[index], [field]: value };
    setCategories(newCategories);
  };

  const handleAddCategory = () => {
    const newCategory: Category = {
      key: `custom-${Date.now()}`,
      label: 'New Area',
      group: 'Personal',
      color: '#A78BFA', // A pleasant default purple
    };
    setCategories([...categories, newCategory]);
  };
  
  const handleRemoveCategory = (index: number) => {
    const newCategories = categories.filter((_, i) => i !== index);
    setCategories(newCategories);
  }

  const handleSave = () => {
    onSave(categories);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true">
      <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <header className="p-6 border-b border-slate-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-100">Customize Categories</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white" aria-label="Close">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </header>

        <main className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-12 gap-x-4 px-2 pb-2 text-sm font-semibold text-slate-400">
              <div className="col-span-4">Label</div>
              <div className="col-span-3">Group</div>
              <div className="col-span-2">Color</div>
          </div>
          {categories.map((category, index) => (
            <div key={category.key} className="grid grid-cols-12 gap-x-4 items-center">
              <div className="col-span-4">
                <input
                  type="text"
                  value={category.label}
                  onChange={(e) => handleFieldChange(index, 'label', e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
              <div className="col-span-3">
                 <input
                  type="text"
                  value={category.group}
                  onChange={(e) => handleFieldChange(index, 'group', e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
              <div className="col-span-2 flex items-center">
                <input
                  type="color"
                  value={category.color.startsWith('hsl') ? '#ffffff' : category.color} // type=color doesn't support hsl, provide fallback
                  onChange={(e) => handleFieldChange(index, 'color', e.target.value)}
                  className="w-10 h-10 p-1 bg-slate-700 border border-slate-600 rounded-md cursor-pointer"
                />
              </div>
              <div className="col-span-3 flex justify-end">
                <button onClick={() => handleRemoveCategory(index)} className="text-red-400 hover:text-red-300 font-semibold text-sm px-2 py-1" aria-label={`Remove ${category.label} category`}>
                  Remove
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={handleAddCategory}
            className="w-full mt-4 px-4 py-2 border-2 border-dashed border-slate-600 text-slate-400 rounded-md hover:border-sky-500 hover:text-sky-400 transition-colors"
          >
            + Add New Category
          </button>
        </main>

        <footer className="p-6 border-t border-slate-700 flex justify-end space-x-4">
          <button onClick={onClose} className="px-5 py-2 text-base font-medium rounded-md text-slate-300 bg-slate-700 hover:bg-slate-600">
            Cancel
          </button>
          <button onClick={handleSave} className="px-5 py-2 text-base font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700">
            Save Changes
          </button>
        </footer>
      </div>
    </div>
  );
};

export default CustomizeCategoriesModal;
