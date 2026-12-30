export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://www.wps.cn/platformUrls',
		path: 'productDetail.productVcode',
	},
	urls: ['productDetail.productButtonUrl'],
});
