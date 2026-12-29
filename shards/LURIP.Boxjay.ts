export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lurip-dev',
		repo: 'boxjay-releases',
	},
	urls: [
		'https://github.com/lurip-dev/boxjay-releases/releases/download/v{version}/Boxjay-{version}-setup.exe',
	],
});
