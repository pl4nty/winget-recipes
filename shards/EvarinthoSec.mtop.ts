export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EvarinthoSec',
		repo: 'mtop',
	},
	urls: [
		'https://github.com/EvarinthoSec/mtop/releases/download/v{version}/mtop-windows-x86_64-{version}.zip',
	],
});
