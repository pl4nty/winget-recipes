export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=TBA&latest=true&type=release',
		path: 'TBA.0.build',
	},
	urls: ['TBA.0.downloads.windows.link', 'TBA.0.downloads.windowsARM64.link'],
});
