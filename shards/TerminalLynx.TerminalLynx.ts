export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://terminallynx.com/changelog',
		regex: /TerminalLynx_(\d+(?:\.\d+)+)_x64-setup\.exe/i,
	},
	urls: [
		'https://terminallynx.com/download/v/{version}/TerminalLynx_{version}_x64-setup.exe',
		'https://terminallynx.com/download/v/{version}/TerminalLynx_{version}_x64_en-US.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://terminallynx.com/changelog',
	},
});
