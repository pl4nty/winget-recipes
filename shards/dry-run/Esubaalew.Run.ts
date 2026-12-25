export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Esubaalew',
		repo: 'run',
	},
	urls: [
		'https://github.com/Esubaalew/run/releases/download/v{version}/run-x86_64-pc-windows-msvc-v{version}.zip',
	],
});
