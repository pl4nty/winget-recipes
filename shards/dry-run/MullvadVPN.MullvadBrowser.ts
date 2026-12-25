export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mullvad',
		repo: 'mullvad-browser',
	},
	urls: [
		'https://github.com/mullvad/mullvad-browser/releases/download/{version}/mullvad-browser-windows-x86_64-{version}.exe',
	],
});
