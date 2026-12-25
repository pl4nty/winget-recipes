export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tisun2',
		repo: 'OofManager',
	},
	urls: ['https://github.com/tisun2/OofManager/releases/download/v{version}/OofManagerSetup.exe'],
});
