export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mscrivo',
		repo: 'OotD',
	},
	urls: [
		'https://github.com/mscrivo/OotD/releases/download/{version}/ootd-{version}.exe',
	],
});
