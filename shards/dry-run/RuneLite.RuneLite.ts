export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'runelite',
		repo: 'launcher',
	},
	urls: [
		{
			url: 'https://github.com/runelite/launcher/releases/download/{version}/RuneLiteSetup32.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		'https://github.com/runelite/launcher/releases/download/{version}/RuneLiteSetup.exe',
		'https://github.com/runelite/launcher/releases/download/{version}/RuneLiteSetupAArch64.exe',
	],
});
