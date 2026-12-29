function wise(product: string, name: string, major: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [
				`https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-${product}`,
			],
			regex: new RegExp(String.raw`\/soft\/${name}_(\d+\.\d+\.\d+)\.\d+\.exe$`, 'i'),
		},
		releaseNotes: {
			releaseNotesUrl: `https://www.wisecleaner.com/blog_sort_${major}.html`,
		},
	});
}

function wiseCleaner(product: string, name: string, q: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [
				`https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-${product}`,
			],
			regex: new RegExp(String.raw`\/soft\/${name}_(\d+\.\d+\.\d+)\.\d+\.exe$`, 'i'),
		},
		releaseNotes: {
			releaseNotesUrl: `https://wisecleaner.blogspot.com/search?q=%22Wise+${q}+v{version}%22`,
		},
	});
}

function wiseCleanerRedirectMatch(product: string, name: string, major: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [
				`https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=${product}`,
			],
			regex: new RegExp(String.raw`\/soft\/${name}_(\d+\.\d+\.\d+)\.(?<build>\d+)\.exe$`, 'i'),
		},
		urls: [
			{
				url: `https://downloads.wisecleaner.com/soft/${name}_{version}.{captures.build}.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.wisecleaner.com/blog_sort_${major}.html`,
		},
	});
}

function wiseCleanerRedirectMatch2(product: string, name: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [
				`https://www.wisecleaner.com/index.php?r=download-product/latest-version&product=wise-${product}-cleaner`,
			],
			regex: new RegExp(String.raw`\/${name}_(?<version>\d+\.\d+\.\d+)\.\d+\.exe$`, 'i'),
		},
	});
}

export default {
	'WiseCleaner.WiseCare365': wiseCleaner('care-365', 'WiseCare365', 'Care+365'),
	'WiseCleaner.WiseDataRecovery': wiseCleaner('data-recovery', 'WDRSetup', 'Data+Recovery'),
	'WiseCleaner.WiseDiskCleaner': wiseCleanerRedirectMatch2('disk', 'WDCFree'),
	'WiseCleaner.WiseDuplicateFinder': wise('duplicate-finder', 'WDFSetup', '21'),
	'WiseCleaner.WiseFolderHider': wiseCleaner('folder-hider', 'WFHSetup', 'Folder+Hider'),
	'WiseCleaner.WiseForceDeleter': wise('force-deleter', 'WFDSetup', '19'),
	'WiseCleaner.WiseGameBooster': wise('game-booster', 'WGBSetup', '10'),
	'WiseCleaner.WiseHotKey': wise('hotkey', 'WHKSetup', '20'),
	'WiseCleaner.WiseImageX': wiseCleanerRedirectMatch('wise-imagex', 'WiseImageX', '31'),
	'WiseCleaner.WiseJetSearch': wise('jetsearch', 'WJSSetup', '2'),
	'WiseCleaner.WiseMemoryOptimizer': wiseCleaner(
		'memory-optimizer',
		'WMOSetup',
		'Memory+Optimizer',
	),
	'WiseCleaner.WiseProgramUninstaller': wise('program-uninstaller', 'WPUSetup', '11'),
	'WiseCleaner.WiseRegistryCleaner': wiseCleanerRedirectMatch2('registry', 'WRCFree'),
	'WiseCleaner.WiseVideoConverter': wise('video-converter', 'WVCSetup', '27'),
	'WiseCleaner.WiseX': wiseCleanerRedirectMatch('wisex', 'WiseX', '34'),
};
