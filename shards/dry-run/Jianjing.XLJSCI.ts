export default defineShard({
	strategy: 'electron-builder',
	version: '{version}.0',
	electronBuilder: {
		url: 'https://oss.xljsci.com/download/latest.yml',
	},
});
