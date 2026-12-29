export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://goto-desktop.goto.com/latest.yml',
	},
	urls: [
		'https://goto-desktop.goto.com/GoToSetup-{version}.exe',
		'https://goto-desktop.goto.com/GoToSetupMachine-{version}-ia32.msi',
		'https://goto-desktop.goto.com/GoToSetupMachine-{version}-x64.msi',
	],
});
