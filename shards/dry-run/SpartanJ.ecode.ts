export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SpartanJ',
		repo: 'ecode',
		tagRegex: /^ecode-/,
	},
	urls: [
		'https://github.com/SpartanJ/ecode/releases/download/{github.rawTag}/ecode-windows-{version}-x86_64.zip',
		'https://github.com/SpartanJ/ecode/releases/download/{github.rawTag}/ecode-windows-{version}-arm64.zip',
	],
});
