export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://win32subsystem.live/supermium/history/',
		regex: /<a href="(?<tag>v(?<major>\d+)-r\d+)\/">Release (?<version>\d+(?:\.\d+)+ R[\d.]+)</,
	},
	urls: [
		'https://github.com/win32ss/supermium/releases/download/{captures.tag}/supermium_{captures.major}_32_setup.exe',
		'https://github.com/win32ss/supermium/releases/download/{captures.tag}/supermium_{captures.major}_64_setup_win10_11.exe',
	],
	releaseNotes: { releaseNotesUrl: 'https://win32subsystem.live/supermium/history/' },
});
