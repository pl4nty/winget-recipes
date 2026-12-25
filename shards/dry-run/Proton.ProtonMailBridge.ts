export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ProtonMail',
		repo: 'proton-bridge',
	},
	urls: [
		'https://github.com/ProtonMail/proton-bridge/releases/download/v{version}/Bridge-Installer.exe',
	],
});
