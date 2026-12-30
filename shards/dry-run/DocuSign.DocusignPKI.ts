// The installer writes the version as 26.4.00.00, winget-pkgs as 26.4.0.0.
const url = 'https://www.docusign.net/Signing/applet/new/DocuSignPKI.exe';

export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		if (!versions.file) throw new Error('No file version in the installer');

		return { version: versions.file.split('.').map(Number).join('.') };
	},
	urls: [url],
});
