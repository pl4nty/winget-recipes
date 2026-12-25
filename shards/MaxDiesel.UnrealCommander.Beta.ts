export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://x-diesel.com/?download',
		regex:
			/Unreal Commander (?<major>\d+)\.(?<minor>\d)(?<patch>\d+) beta \d+ \(build (?<version>\d+)\)/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}.{version}',
	urls: [
		{
			url: 'https://x-diesel.com/download/uncomsetup.exe?32',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://x-diesel.com/download/uncomsetup.exe?64',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://x-diesel.com/download/uncomsetup.msi',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://x-diesel.com/download/uncomsetup.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://x-diesel.com/?whatsnew',
	},
});
