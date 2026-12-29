const url = 'https://download.lsoft.net/PartRecoveryToolkit-Setup.exe';

// The product version is only the major version, so the first three parts of the file version are used.
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		if (!versions.file) throw new Error('No file version in PartRecoveryToolkit-Setup.exe');

		return { version: versions.file.split('.').slice(0, 3).join('.') };
	},
	urls: [url],
	replace: true,
	releaseNotes: { releaseNotesUrl: 'https://www.partition-recovery.com/versions.html' },
});
