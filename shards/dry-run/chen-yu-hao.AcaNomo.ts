export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chen-yu-hao',
		repo: 'Acanomo',
	},
	urls: [
		'https://github.com/chen-yu-hao/Acanomo/releases/download/v{version}/AcaNomo_{version}_x64-setup.exe',
	],
});
