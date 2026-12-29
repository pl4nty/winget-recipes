export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=DP&latest=true&type=release',
		path: 'DP.0.version',
	},
	urls: [
		'https://download.jetbrains.com/resharper/dotUltimate.{version}/JetBrains.dotTrace.{version}.web.exe',
	],
});
