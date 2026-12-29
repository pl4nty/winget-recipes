export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://aibot-install-cdn.easyclaw.com/public/package/easyclawsetup.exe'],
});
