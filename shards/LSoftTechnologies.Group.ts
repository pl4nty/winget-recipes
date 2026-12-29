function active(file: string, notes: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://download.lsoft.net/${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://download.lsoft.net/${file}.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: `https://www.lsoft.net/${notes}`,
		},
		replace: true,
	});
}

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
	'LSoftTechnologies.ActiveDVDEraser': active('EraseDVD-Setup', ''),
	'LSoftTechnologies.ActiveFileRecovery': activeFileVersion(
		'filerecovery-demo',
		'https://www.file-recovery.com/versions.htm',
	),
	'LSoftTechnologies.ActiveISOBurner': active('IsoBurner-Setup', ''),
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
	'LSoftTechnologies.ActiveZDelete': active('ZDeleteSetup', 'zdelete/'),
};
