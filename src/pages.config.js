export default {
    pages: [
        'pages/index/index',
        'pages/case/index',
        'pages/investigation/index',
        'pages/inference/index',
        'pages/accuse/index',
        'pages/review/index',
        'pages/shop/index',
        'pages/profile/index'
    ],
    globalStyle: {
        navigationBarTextStyle: 'white',
        navigationBarTitleText: '逻辑病毒',
        navigationBarBackgroundColor: '#0F0F1A',
        backgroundColor: '#0F0F1A',
        backgroundTextStyle: 'dark'
    },
    tabBar: {
        color: '#64748B',
        selectedColor: '#8B5CF6',
        backgroundColor: '#1A1A2E',
        borderStyle: 'black',
        list: [
            {
                pagePath: 'pages/index/index',
                text: '案件'
            },
            {
                pagePath: 'pages/shop/index',
                text: '商城'
            },
            {
                pagePath: 'pages/profile/index',
                text: '我的'
            }
        ]
    }
};
//# sourceMappingURL=pages.config.js.map