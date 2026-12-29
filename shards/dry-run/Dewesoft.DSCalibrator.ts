export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://dewesoft.com/download/other-software',
		regex:
			/DSCalibrator_(?<x64>\d+)_x64_release_(?<version>\d+_\d+)\.exe[\s\S]*?DSCalibrator_(?<x86>\d+)_x86_release/i,
	},
	urls: [
		'https://downloads.dewesoft.com/other-software/DSCalibrator_{captures.x64}_x64_release_{version}.exe',
		'https://downloads.dewesoft.com/other-software/DSCalibrator_{captures.x86}_x86_release_{version}.exe',
	],
});
