export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wolfgangwarehaus',
		repo: 'jellytoast',
	},
	urls: [
		'https://github.com/wolfgangwarehaus/jellytoast/releases/download/v{version}/jellytoast-{version}-windows-setup.exe',
	],
});
