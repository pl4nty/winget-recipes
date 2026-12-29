export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://data.services.jetbrains.com/products/releases?code=RSU&latest=true&type=release',
		regex: /JetBrains\.dotUltimate\.(\d+(?:\.\d+)+)\.web\.exe/i,
	},
	urls: [
		'https://download.jetbrains.com/resharper/dotUltimate.{version}/JetBrains.dotUltimate.{version}.web.exe',
	],
});
