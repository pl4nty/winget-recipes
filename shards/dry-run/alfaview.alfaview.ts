export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://assets.alfaview.com/stable/win/version.info',
		path: 'versions.0.version',
	},
	urls: [
		'https://assets.alfaview.com/stable/win/alfaview-setup-win-production-{version}.exe',
		'https://assets.alfaview.com/stable/win/alfaview-setup-win-production-{version}.msi',
	],
});
