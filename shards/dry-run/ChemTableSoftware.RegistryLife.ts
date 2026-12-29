export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://files.chemtable.com/rl/registry-life-setup.exe'],
});
