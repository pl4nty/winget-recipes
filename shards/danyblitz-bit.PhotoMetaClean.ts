export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'danyblitz-bit',
		repo: 'photo-metaclean',
	},
	urls: [
		'https://github.com/danyblitz-bit/photo-metaclean/releases/download/v{version}/photo-metaclean.exe',
	],
});
