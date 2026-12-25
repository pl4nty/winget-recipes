export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shep-pm',
		repo: 'shep',
		tagRegex: /^shep-v/,
	},
	urls: [
		'https://github.com/shep-pm/shep/releases/download/{github.rawTag}/shep-x86_64-pc-windows-msvc.zip',
	],
});
