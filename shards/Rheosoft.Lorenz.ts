export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jamesmittlerii',
		repo: 'chaos-sequencer',
	},
	urls: [
		'https://github.com/jamesmittlerii/chaos-sequencer/releases/download/v{version}/Lorenz-{version}-Windows.exe',
	],
});
