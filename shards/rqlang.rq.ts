export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rqlang',
		repo: 'rq',
	},
	urls: [
		'https://github.com/rqlang/rq/releases/download/{version}/rq-windows-x86_64.exe',
	],
});
