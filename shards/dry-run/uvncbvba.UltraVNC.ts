export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://uvnc.com/downloads/ultravnc.html',
		regex: /Latest release version: UltraVNC (?<version>(?<major>\d+)\.(?<minor>\d+)\.\d+\.\d+)/i,
	},
	urls: [
		'https://uvnc.eu/download/{captures.major}{captures.minor}00/UltraVNC_{version|.|}_x86_Setup.exe',
		'https://uvnc.eu/download/{captures.major}{captures.minor}00/UltraVNC_{version|.|}_x64_Setup.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://uvnc.com/downloads/ultravnc.html',
	},
});
