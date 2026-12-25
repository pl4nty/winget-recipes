export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.apple.com/en-us/118595',
		regex:
			/Windows Migration Assistant v(?<version>\d+(?:\.\d+){3})[\s\S]*?https:\/\/updates\.cdn-apple\.com\/(?<path>[^"]+?)\/WindowsMigrationAssistantSetup\.exe/i,
	},
	urls: [
		{
			url: 'https://updates.cdn-apple.com/{captures.path}/WindowsMigrationAssistantSetup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
