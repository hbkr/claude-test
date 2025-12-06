import { Check } from 'lucide-react';

export const pricingPlans = [
  {
    id: 1,
    name: 'スターター',
    price: '9,800',
    period: '月',
    description: '小規模ビジネス向け',
    features: [
      '月500件まで対応',
      '基本的なAI機能',
      'メールサポート',
      '基本レポート',
      '1ユーザー',
    ],
    popular: false,
    gradient: 'from-blue-500 to-blue-600',
    buttonText: '始める',
  },
  {
    id: 2,
    name: 'ビジネス',
    price: '29,800',
    period: '月',
    description: '成長企業向け',
    features: [
      '月3,000件まで対応',
      '全AI機能利用可能',
      '優先サポート',
      '詳細分析レポート',
      'カスタマイズ可能',
      '最大5ユーザー',
      'API アクセス',
    ],
    popular: true,
    gradient: 'from-purple-500 to-pink-500',
    buttonText: '今すぐ始める',
  },
  {
    id: 3,
    name: 'エンタープライズ',
    price: 'カスタム',
    period: '',
    description: '大規模企業向け',
    features: [
      '対応数無制限',
      '専任サポート',
      'API無制限',
      'SLA保証',
      '完全カスタマイズ',
      'ユーザー数無制限',
      'オンボーディング支援',
      '専用インフラ',
    ],
    popular: false,
    gradient: 'from-indigo-500 to-purple-600',
    buttonText: 'お問い合わせ',
  },
];

export { Check };
