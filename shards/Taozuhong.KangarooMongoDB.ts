export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dbkangaroo',
		repo: 'kangaroo',
	},
	urls: [
		'https://github.com/dbkangaroo/kangaroo/releases/download/v{version}/Kangaroo-MongoDB-{version}-x86_64.exe',
	],
});
