export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://aibot-install-cdn.easyclaw.cn/public/package/easyclawcnsetup.exe'],
});
