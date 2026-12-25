export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.unifiedremote.com/download/windows-setup'],
		regex:
			/\/static\/builds\/server\/windows-x86\/(?<build>\d+)\/ServerSetup-(?<version>\d+\.\d+\.\d+)\.\d+\.exe$/i,
	},
	urls: [
		{
			url: 'https://www.unifiedremote.com/static/builds/server/windows-x86/{captures.build}/ServerSetup-{version}.{captures.build}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
