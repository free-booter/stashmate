import { useLoad } from "@tarojs/taro";
import "./index.scss";
import { Progress } from "@tarojs/components";
import { BirthdayCakeOutlined, SmileOutlined } from "@taroify/icons";
import { Navbar } from "@taroify/core";

export default function Index() {
  useLoad(() => {
    console.log("Page loaded.");
  });

  return (
    <div className="px-4 py-4 home-page bg-gradient-to-br from-purple-100 via-pink-50 to-orange-50">
      <Navbar
        title=""
        fixed
        safeArea="top"
        nativeSafeTop
        placeholder
        style={{
          backgroundColor: "transparent",
        }}
      >
        <Navbar.NavLeft icon={<></>}>
          <div className="text-slate-700 fw-bold text-lg">晚上好，Again🌛</div>
          {/* <div className="text-slate-400 text-xs">陪伴你的第1天</div> */}
        </Navbar.NavLeft>
      </Navbar>
      <div className="bg-gradient-to-br from-orange-200 to-pink-200 rounded-3xl p-6 relative overflow-hidden mb-8">
        <div className="mb-4">
          <div>
            <div className="text-orange-900 text-lg font-medium mb-2">
              4件物品即将过期
            </div>
            <div className="text-orange-700 text-sm mb-4">
              避免浪费，及时使用
            </div>
          </div>
        </div>
        <div className="bg-gray-800 text-white px-6 py-2 rounded-full text-sm font-medium w-fit">
          立即查看
        </div>
      </div>
      <div className="mb-8 grid grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute -top-2 -right-2">
            <div className="w-12 h-12 bg-blue-300 rounded-full opacity-30"></div>
          </div>
          <div className="absolute bottom-2 right-2">
            <div className="w-6 h-6 bg-purple-400 rounded-lg opacity-40 rotate-12"></div>
          </div>
          <div className="w-8 h-8 bg-blue-500 rounded-50% flex items-center justify-center mb-3">
            <span className="text-white text-sm font-bold">¥</span>
          </div>
          <h4 className="text-gray-800 font-medium mb-1">总价值</h4>
          <p className="text-2xl font-bold text-gray-900 mb-1">¥100</p>
          <p className="text-gray-600 text-xs">平均 ¥34.4/件</p>
        </div>
        <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute -top-2 -right-2">
            <div className="w-8 h-8 bg-green-300 rounded-lg opacity-40 rotate-45"></div>
          </div>
          <div className="absolute bottom-2 right-2">
            <div className="w-4 h-4 bg-emerald-400 rounded-full opacity-50"></div>
          </div>
          <div className="w-8 h-8 bg-green-500 rounded-50% flex items-center justify-center mb-3">
            <span className="text-white text-sm font-bold">¥</span>
          </div>
          <h4 className="text-gray-800 font-medium mb-1">管理中</h4>
          <p className="text-2xl font-bold text-gray-900 mb-1">40</p>
          <p className="text-gray-600 text-xs">本月新增 0 件</p>
        </div>
      </div>
      <div className="bg-amber-50 rounded-xl p-4 shadow-md mt-4 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
        <div className="flex justify-between items-center bg-white/60 p-3 rounded-xl">
          <div>
            <div className="font-medium text-amber-900">面膜</div>
            <div className="text-sm text-amber-700 mt-1">37天后到期</div>
          </div>
          <div className="text-sm font-medium text-amber-800">¥89.90</div>
        </div>
      </div>
      <div className="bg-white rounded-xl p-4 shadow-md mt-4">
        <div className="text-xl mb-4">物品状态</div>
        <div className="flex items-center mb-2">
          <div className="b-rd-50% bg-green size-3 mr-2"></div>
          <div className="text-slate-5">正常状态</div>
          <div className="ml-auto flex items-center">
            <div className="mr-1">2</div>
            <div className="text-slate-5 text-sm">件</div>
          </div>
        </div>
        <div className="flex items-center mb-2">
          <div className="b-rd-50% bg-amber size-3 mr-2"></div>
          <div className="text-slate-5">正常状态</div>
          <div className="ml-auto flex items-center">
            <div className="mr-1">2</div>
            <div className="text-slate-5 text-sm">件</div>
          </div>
        </div>
        <div className="flex items-center mb-2">
          <div className="b-rd-50% bg-red size-3 mr-2"></div>
          <div className="text-slate-5">已过期</div>
          <div className="ml-auto flex items-center">
            <div className="mr-1">2</div>
            <div className="text-slate-5 text-sm">件</div>
          </div>
        </div>
      </div>
    </div>
  );
}
