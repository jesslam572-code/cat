/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, Cat, ShoppingBag, Scissors, PlaySquare, User, 
  ChevronLeft, Heart, MessageCircle, Share2, Plus, 
  FileText, ShieldCheck, Settings, MapPin, Clock,
  HeadphonesIcon
} from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [selectedCat, setSelectedCat] = useState(null);

  const renderTab = () => {
    switch (currentTab) {
      case 'home': return <HomeModule onSelectCat={setSelectedCat} />;
      case 'market': return <MarketModule />;
      case 'service': return <ServiceModule />;
      case 'community': return <CommunityModule />;
      case 'me': return <MeModule />;
      default: return null;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen relative shadow-sm overflow-hidden flex flex-col font-sans text-gray-900">
      <div className="flex-1 overflow-y-auto pb-20 scrollbar-hide">
        {renderTab()}
      </div>

      {!selectedCat && (
        <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 flex justify-around py-3 pb-safe z-40">
          <NavItem icon={<Cat strokeWidth={currentTab === 'home' ? 2 : 1.5} />} label="首頁" isActive={currentTab === 'home'} onClick={() => setCurrentTab('home')} />
          <NavItem icon={<ShoppingBag strokeWidth={currentTab === 'market' ? 2 : 1.5} />} label="買好嘢" isActive={currentTab === 'market'} onClick={() => setCurrentTab('market')} />
          <NavItem icon={<Scissors strokeWidth={currentTab === 'service' ? 2 : 1.5} />} label="服侍" isActive={currentTab === 'service'} onClick={() => setCurrentTab('service')} />
          <NavItem icon={<PlaySquare strokeWidth={currentTab === 'community' ? 2 : 1.5} />} label="貓圈" isActive={currentTab === 'community'} onClick={() => setCurrentTab('community')} />
          <NavItem icon={<User strokeWidth={currentTab === 'me' ? 2 : 1.5} />} label="我" isActive={currentTab === 'me'} onClick={() => setCurrentTab('me')} />
        </div>
      )}

      {selectedCat && (
        <CatDetails cat={selectedCat} onClose={() => setSelectedCat(null)} />
      )}
    </div>
  );
}

const NavItem = ({ icon, label, isActive, onClick }) => (
  <div onClick={onClick} className={`flex flex-col items-center cursor-pointer ${isActive ? 'text-black' : 'text-gray-400'}`}>
    {icon}
    <span className="text-[10px] mt-1 font-medium">{label}</span>
  </div>
);

const HomeModule = ({ onSelectCat }) => (
  <div className="p-5">
    <div className="flex items-center border border-gray-200 rounded-full px-4 py-2.5 mb-6 bg-white">
      <Search className="w-5 h-5 text-gray-400 mr-2" strokeWidth={1.5} />
      <input placeholder="搵緊咩主子或者好嘢？" className="outline-none w-full text-sm bg-transparent" />
    </div>

    <div className="grid grid-cols-4 gap-4 mb-8">
      <Shortcut icon={<Cat strokeWidth={1.5} className="w-6 h-6"/>} label="搵主子" />
      <Shortcut icon={<ShoppingBag strokeWidth={1.5} className="w-6 h-6"/>} label="買好嘢" />
      <Shortcut icon={<Scissors strokeWidth={1.5} className="w-6 h-6"/>} label="上門服侍" />
      <Shortcut icon={<PlaySquare strokeWidth={1.5} className="w-6 h-6"/>} label="貓圈睇片" />
    </div>

    <div>
      <div className="flex justify-between items-end mb-4">
        <h2 className="text-lg font-bold">精選主子</h2>
        <span className="text-xs text-gray-400 cursor-pointer">睇全部</span>
      </div>
      <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
        {[1, 2, 3].map(i => (
          <div key={i} onClick={() => onSelectCat({ id: i, name: `主子 ${i} 號`, breed: '英國短毛貓', price: '$8,000' })} className="border border-gray-100 rounded-2xl p-4 min-w-[160px] flex-shrink-0 cursor-pointer hover:border-gray-200 transition-colors">
            <div className="bg-[#F9FAFB] rounded-xl h-32 flex items-center justify-center mb-3">
              <Cat className="w-12 h-12 text-gray-300" strokeWidth={1} />
            </div>
            <h3 className="font-medium text-sm">英國短毛貓</h3>
            <p className="text-xs text-gray-500 mt-1">2個月大 • 男仔</p>
            <p className="text-sm font-bold mt-2">$8,000</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Shortcut = ({ icon, label }) => (
  <div className="flex flex-col items-center cursor-pointer">
    <div className="w-12 h-12 border border-gray-100 rounded-full flex items-center justify-center mb-2 bg-white hover:bg-gray-50 transition-colors">
      {icon}
    </div>
    <span className="text-xs font-medium text-gray-700">{label}</span>
  </div>
);

const MarketModule = () => (
  <div className="p-5">
    <h2 className="text-xl font-bold mb-4">買好嘢</h2>
    <div className="flex space-x-6 border-b border-gray-100 mb-6 overflow-x-auto pb-2 scrollbar-hide">
      <span className="font-medium border-b-2 border-black pb-2 whitespace-nowrap cursor-pointer">貓糧</span>
      <span className="text-gray-400 pb-2 whitespace-nowrap cursor-pointer">罐罐</span>
      <span className="text-gray-400 pb-2 whitespace-nowrap cursor-pointer">貓砂</span>
      <span className="text-gray-400 pb-2 whitespace-nowrap cursor-pointer">玩具</span>
    </div>
    <div className="grid grid-cols-2 gap-4">
      {[1, 2, 3, 4, 5, 6].map(i => (
        <div key={i} className="border border-gray-100 rounded-2xl p-3 relative cursor-pointer hover:border-gray-200 transition-colors">
          <div className="bg-[#F9FAFB] rounded-xl h-28 flex items-center justify-center mb-3">
            <ShoppingBag className="w-10 h-10 text-gray-300" strokeWidth={1} />
          </div>
          <h3 className="font-medium text-sm line-clamp-2">無穀物天然貓糧 2kg (三文魚味)</h3>
          <p className="text-sm font-bold mt-2">$280</p>
          <button className="absolute bottom-3 right-3 w-7 h-7 border border-gray-200 rounded-full flex items-center justify-center bg-white hover:bg-gray-50">
            <Plus className="w-4 h-4 text-gray-600" strokeWidth={1.5} />
          </button>
        </div>
      ))}
    </div>
  </div>
);

const ServiceModule = () => (
  <div className="p-5">
    <h2 className="text-xl font-bold mb-6">上門服侍</h2>
    <div className="space-y-4">
      <ServiceCard icon={<Scissors className="w-6 h-6 text-gray-600" strokeWidth={1.5} />} title="沖涼剪毛" desc="專業美容師上門" price="$450起" />
      <ServiceCard icon={<MapPin className="w-6 h-6 text-gray-600" strokeWidth={1.5} />} title="上門鏟屎/餵食" desc="出差旅行必備" price="$150/次" />
      <ServiceCard icon={<Clock className="w-6 h-6 text-gray-600" strokeWidth={1.5} />} title="陪玩保姆" desc="消耗主子精力" price="$100/鐘" />
    </div>

    <div className="mt-8 border border-gray-200 bg-[#F9FAFB] rounded-2xl p-6 text-center">
      <h3 className="font-bold mb-2">想搵外快？</h3>
      <p className="text-sm text-gray-500 mb-4">加入我哋嘅專業團隊，服侍全港主子。</p>
      <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
        登記做認證貓助手
      </button>
    </div>
  </div>
);

const ServiceCard = ({ icon, title, desc, price }) => (
  <div className="border border-gray-100 rounded-2xl p-4 flex items-center cursor-pointer hover:border-gray-200 transition-colors">
    <div className="w-12 h-12 bg-[#F9FAFB] rounded-full flex items-center justify-center mr-4">
      {icon}
    </div>
    <div className="flex-1">
      <h3 className="font-medium">{title}</h3>
      <p className="text-xs text-gray-500 mt-1">{desc}</p>
    </div>
    <span className="text-sm font-bold">{price}</span>
  </div>
);

const CommunityModule = () => (
  <div className="h-full bg-[#111] relative flex flex-col">
    <div className="absolute inset-0 flex items-center justify-center">
      <PlaySquare className="w-16 h-16 text-white opacity-20" strokeWidth={1} />
    </div>
    
    <div className="absolute bottom-0 w-full p-5 pb-24 bg-gradient-to-t from-black/80 to-transparent z-10">
      <div className="flex justify-between items-end">
        <div className="text-white pr-4">
          <h3 className="font-medium text-sm mb-2">@貓奴阿強</h3>
          <p className="text-sm opacity-90 leading-relaxed">主子今日又發脾氣，點算好？😹 #貓星人 #港短</p>
        </div>
        <div className="flex flex-col items-center space-y-6 text-white">
          <div className="flex flex-col items-center cursor-pointer">
            <Heart className="w-7 h-7 mb-1" strokeWidth={1.5} />
            <span className="text-xs">1.2k</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer">
            <MessageCircle className="w-7 h-7 mb-1" strokeWidth={1.5} />
            <span className="text-xs">84</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer">
            <Share2 className="w-7 h-7 mb-1" strokeWidth={1.5} />
            <span className="text-xs">分享</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const MeModule = () => (
  <div className="p-5">
    <div className="flex items-center mb-8 mt-4">
      <div className="w-16 h-16 border border-gray-200 rounded-full flex items-center justify-center mr-4 bg-white">
        <User className="w-8 h-8 text-gray-400" strokeWidth={1} />
      </div>
      <div>
        <h2 className="text-xl font-bold">陳大文</h2>
        <p className="text-sm text-gray-500 mt-1">資深貓奴</p>
      </div>
    </div>

    <div className="space-y-3">
      <MenuRow icon={<FileText className="w-5 h-5 text-gray-600" strokeWidth={1.5} />} label="我張單" />
      <MenuRow icon={<ShieldCheck className="w-5 h-5 text-gray-600" strokeWidth={1.5} />} label="認證狀態" rightText="未認證" />
      <MenuRow icon={<HeadphonesIcon className="w-5 h-5 text-gray-600" strokeWidth={1.5} />} label="聯絡客服" />
      <MenuRow icon={<Settings className="w-5 h-5 text-gray-600" strokeWidth={1.5} />} label="設定" />
    </div>
  </div>
);

const MenuRow = ({ icon, label, rightText }) => (
  <div className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl cursor-pointer hover:border-gray-200 transition-colors">
    <div className="flex items-center">
      <div className="mr-3">{icon}</div>
      <span className="font-medium">{label}</span>
    </div>
    <div className="flex items-center">
      {rightText && <span className="text-xs text-gray-400 mr-2">{rightText}</span>}
      <ChevronLeft className="w-5 h-5 text-gray-300 rotate-180" strokeWidth={1.5} />
    </div>
  </div>
);

const CatDetails = ({ cat, onClose }) => (
  <div className="absolute inset-0 bg-white z-50 flex flex-col animate-in slide-in-from-bottom-4 duration-200">
    <div className="relative h-2/5 bg-[#F9FAFB] flex items-center justify-center">
      <button onClick={onClose} className="absolute top-5 left-5 w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center z-10 hover:bg-gray-50">
        <ChevronLeft className="w-6 h-6 text-black" strokeWidth={1.5} />
      </button>
      <Cat className="w-32 h-32 text-gray-200" strokeWidth={0.5} />
    </div>
    
    <div className="flex-1 p-6 overflow-y-auto pb-24 scrollbar-hide">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h1 className="text-2xl font-bold">{cat.breed}</h1>
          <p className="text-gray-500 mt-1 text-sm">2個月大 • 男仔 • 已絕育</p>
        </div>
        <h2 className="text-2xl font-bold">{cat.price}</h2>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <span className="border border-gray-200 rounded-full px-3 py-1 text-xs text-gray-600">健康保證</span>
        <span className="border border-gray-200 rounded-full px-3 py-1 text-xs text-gray-600">已打齊針</span>
        <span className="border border-gray-200 rounded-full px-3 py-1 text-xs text-gray-600">溫和親人</span>
        <span className="border border-gray-200 rounded-full px-3 py-1 text-xs text-gray-600">識用貓砂</span>
      </div>

      <h3 className="font-bold mb-2">主子簡介</h3>
      <p className="text-sm text-gray-600 leading-relaxed mb-8">
        呢隻英國短毛貓性格超級嗲，鍾意跟住人行，平時最鍾意玩逗貓棒。已經做過全面身體檢查，非常健康。希望搵到一個有愛心、有責任感嘅主人照顧佢一生一世。
      </p>

      <div className="border border-gray-100 rounded-2xl p-4 flex items-center">
        <div className="w-12 h-12 border border-gray-200 rounded-full flex items-center justify-center mr-4 bg-[#F9FAFB]">
          <User className="w-6 h-6 text-gray-400" strokeWidth={1} />
        </div>
        <div>
          <h4 className="font-medium text-sm">繁育舍：MeowMeow HK</h4>
          <p className="text-xs text-gray-500 mt-1">已獲平台認證 • 100% 好評</p>
        </div>
      </div>
    </div>

    <div className="absolute bottom-0 w-full bg-white border-t border-gray-100 p-4 pb-safe flex justify-between items-center">
      <div className="flex flex-col items-center mr-6 cursor-pointer">
        <MessageCircle className="w-6 h-6 text-gray-600 mb-1" strokeWidth={1.5} />
        <span className="text-[10px] text-gray-500 font-medium">傾吓偈</span>
      </div>
      <button className="flex-1 bg-black text-white py-3.5 rounded-full font-medium hover:bg-gray-800 transition-colors">
        即刻帶返屋企
      </button>
    </div>
  </div>
);
