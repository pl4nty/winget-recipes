export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vulongvy',
		repo: 'fixprinter',
	},
	urls: [
		'https://github.com/vulongvy/fixprinter/releases/download/v{version}/Fixprinter_Setup_v{version}.exe',
	],
});
