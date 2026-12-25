export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CoderKinley',
		repo: 'Cli-Music-Player',
	},
	urls: [
		'https://github.com/CoderKinley/Cli-Music-Player/releases/download/v{version}/Musik-Setup.exe',
	],
});
