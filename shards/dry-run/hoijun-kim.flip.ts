export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HoijunKim',
		repo: 'flip',
	},
	urls: [
		'https://github.com/HoijunKim/flip/releases/download/v{version}/flip-v{version}-windows-amd64.zip',
	],
});
