export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://app-updates.agilebits.com/check/1/0/CLI2/en/0/N',
		path: 'version',
	},
	urls: [
		'https://cache.agilebits.com/dist/1P/op2/pkg/v{version}/op_windows_386_v{version}.zip',
		'https://cache.agilebits.com/dist/1P/op2/pkg/v{version}/op_windows_amd64_v{version}.zip',
	],
	releaseNotes: {
		releaseNotesUrl: '{data.relnotes}',
	},
});
