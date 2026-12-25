export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://www.wehago.com/pctalkpub/wehago/latest.yml',
	},
	version: {
		source: 'file',
	},
});
