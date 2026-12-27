export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheLynxHub',
		repo: 'LynxHub',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/TheLynxHub/LynxHub/releases/download/{github.rawTag}/LynxHub-V{version}-win_x64-Setup.exe',
		'https://github.com/TheLynxHub/LynxHub/releases/download/{github.rawTag}/LynxHub-V{version}-win_arm64-Setup.exe',
	],
});
