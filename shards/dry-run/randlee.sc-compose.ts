export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'randlee',
		repo: 'sc-compose',
	},
	urls: [
		'https://github.com/randlee/sc-compose/releases/download/v{version}/sc-compose_{version}_x86_64-pc-windows-msvc.zip',
	],
});
