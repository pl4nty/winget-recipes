function hetman(file: string, notes: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://hetmanrecovery.com/download/hetman_${file}.exe`],
		state: {
			source: 'response-header',
			url: `https://hetmanrecovery.com/download/hetman_${file}.exe`,
			header: 'etag',
		},
		releaseNotes: {
			releaseNotesUrl: `https://hetmanrecovery.com/${notes}version_history.htm`,
		},
		replace: true,
	});
}

export default {
	'Hetman.DataRecoveryPack': hetman('data_recovery_pack', ''),
	'Hetman.InternetSpy': hetman('internet_spy', 'hetman_internet_spy_'),
	'Hetman.OfficeRecovery': hetman('office_recovery', 'hetman_office_recovery_'),
	'Hetman.PartitionRecovery': hetman('partition_recovery', 'hetman_partition_recovery_'),
	'Hetman.PhotoRecovery': hetman('photo_recovery', 'hetman_photo_recovery_'),
	'Hetman.RAIDRecovery': hetman('raid_recovery', 'hetman_raid_recovery_'),
	'Hetman.Uneraser': hetman('uneraser', 'hetman_uneraser_'),
};
