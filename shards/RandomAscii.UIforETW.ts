export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'randomascii',
		repo: 'UIforETW',
	},
	urls: [
		'https://github.com/randomascii/UIforETW/releases/download/{github.rawTag}/etwpackage{version}.zip',
	],
});
