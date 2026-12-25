export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lauthieb',
		repo: 'code-notes',
	},
	urls: [
		'https://github.com/lauthieb/code-notes/releases/download/{github.rawTag}/code-notes-{version}.exe',
	],
});
