export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://bim.dalux.com/desktop/DaluxDesktop.msi'],
});
