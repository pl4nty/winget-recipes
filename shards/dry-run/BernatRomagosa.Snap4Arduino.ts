export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bromagosa',
		repo: 'Snap4Arduino',
	},
	urls: [
		'https://github.com/bromagosa/Snap4Arduino/releases/download/{version}/Snap4Arduino_desktop-win-installer-32_{version}.zip',
		{
			url: 'https://github.com/bromagosa/Snap4Arduino/releases/download/{version}/Snap4Arduino_desktop-win-installer-64_{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
