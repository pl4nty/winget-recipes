export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenCoworkAI',
		repo: 'open-codesign',
	},
	urls: [
		'https://github.com/OpenCoworkAI/open-codesign/releases/download/v{version}/open-codesign-{version}-x64-setup.exe',
		'https://github.com/OpenCoworkAI/open-codesign/releases/download/v{version}/open-codesign-{version}-arm64-setup.exe',
	],
});
