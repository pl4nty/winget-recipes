export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'atomfritte-lead',
		repo: 'largecopy',
	},
	urls: ['https://github.com/atomfritte-lead/largecopy/releases/download/v{version}/largecopy.exe'],
});
