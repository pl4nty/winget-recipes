export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sponge.xdpxi.dev/',
		regex: /href="\/releases\/(?<version>\d+(?:\.\d+)+)"[^>]*>Release Notes</i,
	},
	urls: ['http://cdn.xdpxi.net:8716/sponge/{version}/sponge-{version}-windows-installer.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://sponge.xdpxi.dev/releases/{version}',
	},
});
