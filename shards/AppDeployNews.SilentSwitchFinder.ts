export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.appdeploynews.com/adn-silent-switch-finder/',
		regex: /ADN%20Silent%20Switch%20Finder(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://www.appdeploynews.com/downloads/ADN_Silent_Switch_Finder/ADN%20Silent%20Switch%20Finder{version}.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.appdeploynews.com/update-adn-silent-switch-finder/',
	},
});
