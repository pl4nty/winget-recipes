export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenVR-Advanced-Settings',
		repo: 'OpenVR-AdvancedSettings',
	},
	urls: [
		{
			url: 'https://github.com/OpenVR-Advanced-Settings/OpenVR-AdvancedSettings/releases/download/{version}/AdvancedSettings-{version}-Installer.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
