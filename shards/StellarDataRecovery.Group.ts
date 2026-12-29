function stellar(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			{
				url: `https://cloud.stellarinfo.com/${file}.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		state: {
			source: 'response-header',
			url: `https://cloud.stellarinfo.com/${file}.exe`,
			header: 'etag',
		},
		replace: true,
	});
}

function stellarDataRecovery(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.stellarinfo.com/${page}.php`,
			regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
		},
		urls: [
			{
				url: `https://cloud.stellarinfo.com/${file}.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
		replace: true,
	});
}

function stellarDataRecoveryPageMatch(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.stellarinfo.com/${page}.php`,
			regex: /<strong>Version:<\/strong><\/td>\s*<td>(\d+(?:\.\d+)+)<\/td>/i,
		},
		urls: [
			{
				url: `https://cloud.stellarinfo.com/${file}.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

function stellarDataRecoveryPageMatch2(page: string, extension: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.stellarinfo.com/${page}.${extension}`,
			regex: /"softwareVersion":\s*"(\d+(?:\.\d+)+)"/i,
		},
		urls: [
			{
				url: `https://cloud.stellarinfo.com/${file}.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

export default {
	'StellarDataRecovery.StellarConverterForEDB': stellar('StellarConverterforEDB'),
	'StellarDataRecovery.StellarConverterForOST': stellarDataRecoveryPageMatch2(
		'convert-ost-to-pst',
		'php',
		'StellarConverterforOST-Corporate',
	),
	'StellarDataRecovery.StellarDataRecovery': stellarDataRecovery(
		'windows-data-recovery',
		'StellarDataRecovery',
	),
	'StellarDataRecovery.StellarExtractorforWindowsBackup': stellar(
		'StellarExtractorforWindowsBackup',
	),
	'StellarDataRecovery.StellarFileEraser': stellarDataRecoveryPageMatch(
		'data-erasure/file-eraser',
		'StellarFileEraser',
	),
	'StellarDataRecovery.StellarMigratorForExchange': stellarDataRecovery(
		'exchange-migration',
		'StellarMigratorforExchange',
	),
	'StellarDataRecovery.StellarPhotoRecovery': stellar('StellarPhotoRecovery'),
	'StellarDataRecovery.StellarRepairForAccess': stellarDataRecoveryPageMatch(
		'access-database-repair',
		'StellarRepairforAccess',
	),
	'StellarDataRecovery.StellarRepairforActiveDirectory': stellar('StellarRepairforActiveDirectory'),
	'StellarDataRecovery.StellarRepairForExcel': stellarDataRecoveryPageMatch(
		'repair-excel-file',
		'StellarRepairforExcel',
	),
	'StellarDataRecovery.StellarRepairForExchange': stellarDataRecoveryPageMatch2(
		'edb-exchange-server-recovery',
		'htm',
		'StellarRepairforExchange',
	),
	'StellarDataRecovery.StellarRepairForMSSQL': stellarDataRecovery(
		'sql-recovery',
		'StellarRepairforMSSQL',
	),
	'StellarDataRecovery.StellarRepairforOutlook': stellar('StellarRepairforOutlook-Professional'),
	'StellarDataRecovery.StellarRepairForPDF': stellar('StellarRepairforPDF'),
	'StellarDataRecovery.StellarRepairforSQLite': stellar('demo/StellarRepairforSQLite'),
	'StellarDataRecovery.StellarRepairForVideo': stellarDataRecovery(
		'disk-recovery/video-repair',
		'StellarRepairforVideo',
	),
};
