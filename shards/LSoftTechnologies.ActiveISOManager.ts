const url = 'https://download.lsoft.net/ActiveISO-Setup.exe';

// The product version is only the major version, so the first three parts of the file version are used.
export default defineShard({
	strategy: async () => {
		const { versions } = await Anthelion.komac.analyzeInstaller(url);
		if (!versions.file) throw new Error('No file version in ActiveISO-Setup.exe');

		return { version: versions.file.split('.').slice(0, 3).join('.') };
	},
	urls: [url],
	replace: true,
	releaseNotes: { releaseNotesUrl: 'https://www.ntfs.com/iso_file_manager_history.htm' },
});
