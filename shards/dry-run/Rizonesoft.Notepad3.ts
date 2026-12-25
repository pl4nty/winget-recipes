export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rizonesoft',
		repo: 'Notepad3',
		tagRegex: /^RELEASE_/,
	},
	urls: [
		'https://github.com/rizonesoft/Notepad3/releases/download/{github.rawTag}/Notepad3_{version}_x86_Setup.exe',
		'https://github.com/rizonesoft/Notepad3/releases/download/{github.rawTag}/Notepad3_{version}_x64_Setup.exe',
	],
});
