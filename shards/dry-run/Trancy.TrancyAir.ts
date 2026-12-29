export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://static.trancy.org/air/latest-windows.json',
		path: 'version',
	},
	urls: ['https://static.trancy.org/air/releases/v{version}/TrancyAir_{version}_x64-setup.exe'],
});
