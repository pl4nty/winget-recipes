// The product version is only the major version, so the first three parts of the file version are used.
function activeFileVersion(file: string, releaseNotesUrl: string) {
	const url = `https://download.lsoft.net/${file}.exe`;
	return defineShard({
		strategy: async () => {
			const { versions } = await Anthelion.komac.analyzeInstaller(url);
			if (!versions.file) throw new Error(`No file version in ${file}.exe`);

			return { version: versions.file.split('.').slice(0, 3).join('.') };
		},
		urls: [url],
		replace: true,
		releaseNotes: { releaseNotesUrl },
	});
}

export default {
	'LSoftTechnologies.ActiveDataBurner': activeFileVersion(
		'BurnDataCD-Setup',
		'https://www.ntfs.com/DVD_data_burner.htm',
	),
	'LSoftTechnologies.ActiveDiskImage': activeFileVersion(
		'DiskImageTrialSetup',
		'https://www.disk-image.com/history.htm',
	),
	'LSoftTechnologies.ActiveFileRecovery': activeFileVersion(
		'filerecovery-demo',
		'https://www.file-recovery.com/versions.htm',
	),
	'LSoftTechnologies.ActiveISOManager': activeFileVersion(
		'ActiveISO-Setup',
		'https://www.ntfs.com/iso_file_manager_history.htm',
	),
	'LSoftTechnologies.ActivePartitionRecovery': activeFileVersion(
		'PartRecoveryToolkit-Setup',
		'https://www.partition-recovery.com/versions.html',
	),
	'LSoftTechnologies.ActiveUNERASER': activeFileVersion(
		'UNERASER-FREE-Setup',
		'https://www.uneraser.com/history.htm',
	),
};
