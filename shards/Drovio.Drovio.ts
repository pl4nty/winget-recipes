export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://repository.drovio.com/',
		regex: /\/stable\/drovio\/win64\/3\.x\/(\d+(?:\.\d+)+)\/drovio\-win64\.exe/i,
	},
	urls: [
		'https://repository.drovio.com/stable/drovio/win64/3.x/{version}/drovio-win64.exe',
		'https://repository.drovio.com/stable/drovio/win_arm64/3.x/{version}/drovio-win-arm64.exe',
	],
});
