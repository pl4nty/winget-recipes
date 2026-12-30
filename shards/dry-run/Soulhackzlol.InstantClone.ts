export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Soulhackzlol',
		repo: 'InstantClone',
	},
	urls: [
		'https://github.com/Soulhackzlol/InstantClone/releases/download/v{version}/instantclone-v{version}-windows-x64.exe',
	],
});
