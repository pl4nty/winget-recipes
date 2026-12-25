export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cairoshell',
		repo: 'cairoshell',
	},
	urls: [
		'https://github.com/cairoshell/cairoshell/releases/download/v{version}/CairoSetup_32bit.exe',
		'https://github.com/cairoshell/cairoshell/releases/download/v{version}/CairoSetup_64bit.exe',
		'https://github.com/cairoshell/cairoshell/releases/download/v{version}/CairoSetup_ARM64.exe',
	],
});
