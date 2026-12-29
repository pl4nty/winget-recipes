export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bloznelis',
		repo: 'typioca',
	},
	urls: [
		'https://github.com/bloznelis/typioca/releases/download/{version}/typioca-win-amd64.exe',
		'https://github.com/bloznelis/typioca/releases/download/{version}/typioca-win-arm64.exe',
	],
});
