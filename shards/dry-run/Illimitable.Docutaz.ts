export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Illimitable-Consulting-Private-Limited',
		repo: 'docutaz',
	},
	urls: [
		'https://github.com/Illimitable-Consulting-Private-Limited/docutaz/releases/download/v{version}/docutaz-{version}-windows-x86_64-setup.exe',
	],
});
