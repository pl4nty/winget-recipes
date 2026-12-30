export default defineShard({
	strategy: 'redirect-match',
	version: { source: 'display' },
	redirectMatch: {
		url: ['https://rest-prod.tenet.textexpander.com/download?platform=windows'],
		regex:
			/(?<folder>https:\/\/cdn\.textexpander\.com\/.+\/)(?<file>TextExpanderSetup-[\d.]+\.exe)/,
	},
	urls: [
		'{captures.folder}{captures.file}',
		'{captures.folder}TextExpander_x86.msi',
		'{captures.folder}TextExpander_x64.msi',
	],
});
