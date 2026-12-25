export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Pixeval',
		repo: 'Pixeval',
	},
	urls: [
		'https://github.com/Pixeval/Pixeval/releases/download/{version}/Pixeval-win-x64-Setup.exe',
		'https://github.com/Pixeval/Pixeval/releases/download/{version}/Pixeval-win-x86-Setup.exe',
		'https://github.com/Pixeval/Pixeval/releases/download/{version}/Pixeval-win-arm64-Setup.exe',
	],
});
