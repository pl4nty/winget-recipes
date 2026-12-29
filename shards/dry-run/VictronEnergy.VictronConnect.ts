export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://updates.victronenergy.com/feeds/VictronConnect/windows/w10/VictronConnectInstaller.exe',
	],
});
