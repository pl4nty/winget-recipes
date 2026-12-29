export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hazeliscoding',
		repo: 'staypaw',
	},
	urls: [
		'https://github.com/hazeliscoding/staypaw/releases/download/v{version}/staypaw-setup-win-x64.exe',
	],
});
