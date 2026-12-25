export default defineShard({
	strategy: 'sourceforge',
	sourceforge: {
		method: 'rss',
		project: 'libusbdotnet',
		file: 'LibUsbDotNet_Setup.{version}.exe',
	},
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/libusbdotnet/files/LibUsbDotNet/LibUsbDotNet%20v{version}/LibUsbDotNet_Setup.{version}.exe/download',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
