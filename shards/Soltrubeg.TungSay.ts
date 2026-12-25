export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Soltrubeg',
		repo: 'TungSay',
	},
	urls: ['https://github.com/Soltrubeg/TungSay/releases/download/v{version}/tungsay.exe'],
});
