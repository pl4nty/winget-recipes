export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{ url: 'https://www.havysoft.cl/download/ME_Install.zip', overrides: { Architecture: 'x64' } },
	],
});
