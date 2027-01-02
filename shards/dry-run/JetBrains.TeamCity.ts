export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=TC&latest=true&type=release',
		path: 'TC.0.version',
	},
	urls: ['https://download.jetbrains.com/teamcity/TeamCity-{version}.exe'],
});
