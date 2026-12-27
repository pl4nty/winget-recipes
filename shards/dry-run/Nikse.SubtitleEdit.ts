export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SubtitleEdit',
		repo: 'subtitleedit',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/SubtitleEdit/subtitleedit/releases/download/{github.rawTag}/SubtitleEdit-Windows-x64-Setup.exe',
	],
});
