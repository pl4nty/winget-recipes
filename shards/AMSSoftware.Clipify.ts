export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://clipify.net/',
		regex: /item-left">Version<\/div>\s*<div class="tech-details__item-right">(\d+(?:\.\d+)+)</i,
	},
	urls: [
		{
			url: 'https://ams-photo-software.com/install/ClipifyAMS.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://clipify.net/',
	},
});
