export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vibe42.ai/downloads/api/meta',
		regex:
			/(?<version>\d+(?:\.\d+)+)\/(?<build>\d+)\/(?<part2>[0-9a-f]+)\/Vibe42-\k<version>-x(?<part3>[\d._]+)-pc-windows-msvc\.exe/i,
	},
	urls: [
		'https://get.vibe42.app/client-releases/windows_stable/native_app/windows/x86_64/{version}/{captures.build}/{captures.part2}/Vibe42-{version}-x86_64-pc-windows-msvc.exe',
	],
});
