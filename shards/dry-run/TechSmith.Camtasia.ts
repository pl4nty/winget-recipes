export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://download.techsmith.com/camtasiastudio/releases/camtasia.exe',
			overrides: { Architecture: 'x64' },
		},
		'https://download.techsmith.com/camtasiastudio/releases/camtasia.msi',
	],
});
