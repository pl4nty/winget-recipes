export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'makise2060',
		repo: 'dsh-agent',
	},
	urls: [
		'https://github.com/makise2060/dsh-agent/releases/download/v{version}/DSH-Agent_{version}_x64-setup.exe',
	],
});
