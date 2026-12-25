export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WhiteMagic',
		repo: 'JoystickGremlin',
		tagRegex: /^Release_/,
	},
	urls: [
		{
			url: 'https://github.com/WhiteMagic/JoystickGremlin/releases/download/{github.rawTag}/Joystick.Gremlin.R{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
