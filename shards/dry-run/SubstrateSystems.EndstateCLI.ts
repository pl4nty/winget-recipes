export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'substrate-systems',
		repo: 'endstate',
	},
	urls: ['https://github.com/substrate-systems/endstate/releases/download/v{version}/endstate.exe'],
});
