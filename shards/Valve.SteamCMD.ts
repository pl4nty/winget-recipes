const installer = {
	url: 'https://steamcdn-a.akamaihd.net/client/installer/steamcmd.zip',
	overrides: { Architecture: 'x86' as const },
	nestedInstallerMatches: ['steamcmd.exe'],
};

// The exe pads its version with zeros (02.02.95.35), unlike winget-pkgs (2.2.95.35).
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(installer);
		if (!versions.file) throw new Error('No file version in steamcmd.exe');

		return { version: versions.file.split('.').map(Number).join('.') };
	},
	urls: [installer],
	state: { source: 'response-header', url: installer.url, header: 'etag' },
	replace: true,
});
