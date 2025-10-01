export default defineAppConfig({
  pages: ["pages/index/index", "pages/items/index", "pages/profile/index","pages/items/components/itemForm/index"],

  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#fff",
    navigationBarTitleText: "WeChat",
    navigationBarTextStyle: "black",
  },
  tabBar: {
    list: [
      {
        pagePath: "pages/index/index",
        text: "首页",
        // iconPath: "assets/icons/home.png",
        // selectedIconPath: "assets/icons/home-filled.png",
      },
      {
        pagePath: "pages/items/index",
        text: "物品",
        // iconPath: "assets/icons/items.png",
        // selectedIconPath: "assets/icons/items-filled.png",
      },
      {
        pagePath: "pages/profile/index",
        text: "我的",
        // iconPath: "assets/icons/profile.png",
        // selectedIconPath: "assets/icons/profile-filled.png",
      },
    ],
  },
});
