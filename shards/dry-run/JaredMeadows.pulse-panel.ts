export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'meadowsjared',
		repo: 'pulse-panel',
	},
	urls: [
		'https://github.com/meadowsjared/pulse-panel/releases/download/v{version}/pulse-panel_{version}.exe',
	],
});
