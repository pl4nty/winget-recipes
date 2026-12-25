export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn-us-1.comaps.app/windows/?C=M;O=D',
		regex: /href="(\d{4}\.\d{2}\.\d{2}(?:-[0-9a-z-]+)?)\/"/i,
	},
	urls: [
		{
			url: 'https://cdn-us-1.comaps.app/windows/{version}/CoMaps-windows-x64-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://comaps.app/latest/',
	},
});
