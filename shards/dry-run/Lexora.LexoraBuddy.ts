export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'useLexora',
		repo: 'Lexora',
	},
	urls: [
		'https://github.com/useLexora/Lexora/releases/download/v{version}/Lexora-Buddy-{version}-windows-x64.exe',
		'https://github.com/useLexora/Lexora/releases/download/v{version}/Lexora-Buddy-{version}-windows-arm64.exe',
	],
});
