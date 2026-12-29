export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=RSU&latest=true&type=release',
		path: 'RSU.0.version',
	},
	urls: [
		'https://download.jetbrains.com/resharper/dotUltimate.{version}/JetBrains.ReSharper.{version}.web.exe',
	],
});
