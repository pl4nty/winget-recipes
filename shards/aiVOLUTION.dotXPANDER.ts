export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ThMoJe',
		repo: 'dotXPANDER-Releases',
	},
	urls: [
		'https://github.com/ThMoJe/dotXPANDER-Releases/releases/download/v{version}/dotXPANDER-x64-Setup.exe',
		'https://github.com/ThMoJe/dotXPANDER-Releases/releases/download/v{version}/dotXPANDER-arm64-Setup.exe',
	],
});
