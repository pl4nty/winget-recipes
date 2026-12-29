export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gajim.org/download/',
		regex:
			/https:\/\/gajim\.org\/downloads\/(?<branch>\d+\.\d+)\/Gajim-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://gajim.org/downloads/{captures.branch}/Gajim-{version}.exe'],
});
