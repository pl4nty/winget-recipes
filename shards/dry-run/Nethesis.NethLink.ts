export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NethServer',
		repo: 'nethlink',
	},
	urls: [
		'https://github.com/NethServer/nethlink/releases/download/v{version}/nethlink-{version}-setup.exe',
	],
});
