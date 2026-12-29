export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://devolutions.net/launcher/download',
		regex:
			/https:\/\/cdn\.devolutions\.net\/download\/Setup\.Devolutions\.Launcher\.(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: ['https://cdn.devolutions.net/download/Setup.Devolutions.Launcher.{version}.msi'],
});
