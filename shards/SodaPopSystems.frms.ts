export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BStenfors9119',
		repo: 'frms',
	},
	urls: [
		'https://github.com/BStenfors9119/frms/releases/download/v{version}/frms_{version}_amd64.zip',
	],
});
