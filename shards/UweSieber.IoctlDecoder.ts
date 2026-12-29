const installer = {
	url: 'https://www.uwe-sieber.de/files/IoctlDecoder.zip',
	overrides: { Architecture: 'x64' as const },
	nestedInstallerMatches: ['IoctlDecoder.exe'],
};

// The exe names its version 0.04, which winget-pkgs writes as 0.4.0.0.
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(installer);
		if (!versions.file) throw new Error('No file version in IoctlDecoder.exe');

		return { version: [...versions.file.split('.').map(Number), 0, 0].join('.') };
	},
	urls: [installer],
	state: { source: 'response-header', url: installer.url, header: 'etag' },
	releaseNotes: {
		releaseNotesUrl: 'https://www.uwe-sieber.de/misc_tools_e.html#deviceiocontrolcodedecoder',
	},
	replace: true,
});
