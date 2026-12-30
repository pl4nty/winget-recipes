export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'poron2356-a11y',
		repo: 'SnapBolt',
	},
	urls: [
		'https://github.com/poron2356-a11y/SnapBolt/releases/download/v{version}/SnapBolt_Setup.exe',
	],
});
