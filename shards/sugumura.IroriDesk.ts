export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sugumura',
		repo: 'IroriDesk',
	},
	urls: [
		'https://github.com/sugumura/IroriDesk/releases/download/v{version}/IroriDesk_{version}_x64-setup.exe',
	],
});
