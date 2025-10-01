import { View, Text } from "@tarojs/components";
import Taro from "@tarojs/taro"
import "./index.scss";
import { Button, Search } from "@taroify/core";
import { useState } from "react";

export default function Items() {
  const [keyword, setKeyword] = useState("");
  const linkTo = (url:string) => {
    Taro.navigateTo({
      url
    })
  }
  return (
    <View className="items-page w-full">
      <View className="flex items-center w-full">
        <Search
          className="flex-1"
          value={keyword}
          placeholder="请输入物品关键词"
          onChange={(e) => setKeyword(e.detail.value)}
        />
        <Button onClick={() => linkTo("/pages/items/components/itemForm/index")}>新增</Button>
      </View>
      <View className="mx-2 mt-4">
        <View className="bg-white b-solid b-1px b-slate-100 rounded-2xl p-2">
          <View className="flex items-center">
            <View className="flex-1">
              <View className="text-lg">酸奶</View>
              <View className="color-red">¥10</View>
            </View>
            <View className="text-lg text-gray-500">
              1 <Text className="text-sm">天</Text>
            </View>
          </View>
          <View className="flex items-center justify-between mt-1">
            <View className="text-xs b-solid border-1px p-4rpx rounded-2 text-gray-500">
              食品
            </View>
            {/* <View className="text-sm">已过期1天</View> */}
            <View className="text-sm">10天后过期</View>
          </View>
        </View>
      </View>
    </View>
  );
}
