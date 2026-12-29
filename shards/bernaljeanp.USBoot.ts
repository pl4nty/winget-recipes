export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bernaljeanp',
		repo: 'usboot',
	},
	urls: [
		'https://github.com/bernaljeanp/usboot/releases/download/v{version}/USBoot_{version}_x64-setup.exe',
	],
});
