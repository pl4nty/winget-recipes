export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IvanIsCoding',
		repo: 'celq',
	},
	urls: [
		'https://github.com/IvanIsCoding/celq/releases/download/v{version}/celq-windows-x86_64.zip',
	],
});
