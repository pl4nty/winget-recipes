export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://conchshell.app/windows/',
		regex: /(\d+(?:\.\d+)+)\/Conchshell_\d+(?:\.\d+)+_x64-setup\.exe/i,
	},
	urls: [
		'https://conchshell.app/updates/{version}/Conchshell_{version}_x64-setup.exe',
		'https://conchshell.app/updates/{version}/Conchshell_{version}_x64_en-US.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://conchshell.app/changelog/#v{version}',
	},
});
