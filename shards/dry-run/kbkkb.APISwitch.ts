export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kbkkb',
		repo: 'APISwitch',
	},
	urls: [
		{
			url: 'https://github.com/kbkkb/APISwitch/releases/download/v{version}/APISwitch-Setup-v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
