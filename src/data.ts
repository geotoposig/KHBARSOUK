export interface MarketPrice {
  id: string;
  name: string;
  category: 'vegetables' | 'fruits' | 'meat';
  unit: string;
  centralPrice: number;
  soukPrice: number;
  trend: 'up' | 'down' | 'stable';
  lastUpdated: string;
}

export const MARKET_DATA: MarketPrice[] = [
  // Vegetables
  { id: '1', name: 'طماطم (مطيشة)', category: 'vegetables', unit: 'كلغ', centralPrice: 6.5, soukPrice: 5.0, trend: 'up', lastUpdated: '2024-03-11' },
  { id: '2', name: 'بطاطس (بطاطا)', category: 'vegetables', unit: 'كلغ', centralPrice: 5.0, soukPrice: 4.5, trend: 'stable', lastUpdated: '2024-03-11' },
  { id: '3', name: 'بصل (بصلة)', category: 'vegetables', unit: 'كلغ', centralPrice: 4.0, soukPrice: 3.5, trend: 'down', lastUpdated: '2024-03-11' },
  { id: '4', name: 'جزر (خيزو)', category: 'vegetables', unit: 'كلغ', centralPrice: 5.5, soukPrice: 4.0, trend: 'stable', lastUpdated: '2024-03-11' },
  { id: '5', name: 'فلفل أخضر', category: 'vegetables', unit: 'كلغ', centralPrice: 8.0, soukPrice: 7.0, trend: 'up', lastUpdated: '2024-03-11' },
  
  // Fruits
  { id: '6', name: 'برتقال (ليمون)', category: 'fruits', unit: 'كلغ', centralPrice: 6.0, soukPrice: 5.0, trend: 'down', lastUpdated: '2024-03-11' },
  { id: '7', name: 'تفاح محلي', category: 'fruits', unit: 'كلغ', centralPrice: 12.0, soukPrice: 10.0, trend: 'stable', lastUpdated: '2024-03-11' },
  { id: '8', name: 'موز (بنان)', category: 'fruits', unit: 'كلغ', centralPrice: 11.0, soukPrice: 10.5, trend: 'up', lastUpdated: '2024-03-11' },
  
  // Meat
  { id: '9', name: 'لحم غنمي', category: 'meat', unit: 'كلغ', centralPrice: 110.0, soukPrice: 100.0, trend: 'up', lastUpdated: '2024-03-11' },
  { id: '10', name: 'لحم بقري', category: 'meat', unit: 'كلغ', centralPrice: 95.0, soukPrice: 85.0, trend: 'stable', lastUpdated: '2024-03-11' },
  { id: '11', name: 'دجاج رومي', category: 'meat', unit: 'كلغ', centralPrice: 18.0, soukPrice: 17.0, trend: 'down', lastUpdated: '2024-03-11' },
];
