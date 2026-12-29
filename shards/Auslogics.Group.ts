function auslogics(folder: string, notes: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://downloads.auslogics.com/en/${folder}-setup.exe`],
		state: {
			source: 'response-header',
			url: `https://downloads.auslogics.com/en/${folder}-setup.exe`,
			header: 'etag',
		},
		replace: true,
		releaseNotes: {
			releaseNotesUrl: `https://www.auslogics.com/en/software/${notes}/ajax/history/`,
		},
	});
}

function auslogicsPageMatch(page: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.auslogics.com/en/software/${page}/`,
			regex: /Version (\d+(?:\.\d+)+) \|/i,
		},
		urls: [`https://downloads.auslogics.com/en/${page}/auslogics-${page}-setup.exe`],
		releaseNotes: {
			releaseNotesUrl: `https://www.auslogics.com/en/software/${page}/ajax/history/`,
		},
		replace: true,
	});
}

export default {
	'Auslogics.BoostSpeed': auslogics('boost-speed/auslogics-boost-speed', 'boost-speed'),
	'Auslogics.DiskDefrag': auslogics('disk-defrag/auslogics-disk-defrag', 'disk-defrag'),
	'Auslogics.DriverUpdater': auslogicsPageMatch('driver-updater'),
	'Auslogics.DuplicateFileFinder': auslogics(
		'duplicate-file-finder/auslogics-duplicate-file-finder',
		'duplicate-file-finder',
	),
	'Auslogics.FileRecovery': auslogics('file-recovery/auslogics-file-recovery', 'file-recovery'),
	'Auslogics.RegistryCleaner': auslogics(
		'registry-cleaner/auslogics-registry-cleaner',
		'registry-cleaner',
	),
	'Auslogics.RegistryDefrag': auslogics(
		'registry-defrag/auslogics-registry-defrag',
		'registry-defrag',
	),
	'Auslogics.SSDOptimizer': auslogicsPageMatch('ssd-optimizer'),
	'Auslogics.WindowsSlimmer': auslogics(
		'windows-slimmer/auslogics-windows-slimmer',
		'windows-slimmer',
	),
};
