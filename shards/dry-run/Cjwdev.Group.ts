import { versionHistory } from '../../scripts/shards-lib/Cjwdev';

function cjwdev(folder: string, file: string, name: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: `https://cjwdev.com/Software/${folder}/${file}.zip`,
				nestedInstallerMatches: [`${name}.exe`],
			},
		],
		releaseNotes: versionHistory(folder),
	});
}

function cjwdevStatic(path: string, file: string, otherFile: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: `https://cjwdev.com/Software/${path}.zip`,
				overrides: {
					Architecture: 'x86',
				},
				nestedInstallerMatches: [file],
			},
		],
		releaseNotes: versionHistory(otherFile),
	});
}

function cjwdevStatic2(folder: string, file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: `https://cjwdev-pub.s3.amazonaws.com/${folder}/${file}.zip`,
				nestedInstallerMatches: [`${file}.exe`],
			},
		],
	});
}

export default {
	'Cjwdev.ADAccountResetTool': cjwdev(
		'AccountReset',
		'AccountResetInstaller',
		'AccountResetInstaller',
	),
	'Cjwdev.ADInfo.Free': cjwdevStatic(
		'ADReportingTool/ADInfoInstaller',
		'AdInfoInstaller.msi',
		'ADReportingTool',
	),
	'Cjwdev.ADPermissionsReporter.Free': cjwdevStatic2(
		'AdPermissionsReporter',
		'ADPermissionsReporter',
	),
	'Cjwdev.ADPhotoEdit.Bulk.Trial': defineShard({
		strategy: 'static',
		version: {
			source: 'display',
		},
		urls: [
			{
				url: 'https://cjwdev.com/Software/ADPhotoEdit/Bulk/ADPhotoEditBulkTrialSetup.zip',
				overrides: {
					Architecture: 'x86',
				},
				nestedInstallerMatches: ['ADPhotoEditSetup.msi'],
			},
		],
		releaseNotes: versionHistory('ADPhotoEdit'),
	}),
	'Cjwdev.ADPhotoEdit.Free': cjwdevStatic(
		'ADPhotoEdit/ADPhotoEditSetup',
		'ADPhotoEditFreeSetup.exe',
		'ADPhotoEdit',
	),
	'Cjwdev.ADTidy.Free': cjwdev('ADTidy', 'ADTidyInstaller', 'ADTidyClient'),
	'Cjwdev.GetLocalAdminsGUI': cjwdev(
		'GetLocalAdminsGUI',
		'GetLocalAdminsGUI',
		'GetLocalAdminsGUISetup',
	),
	'Cjwdev.ManagedServiceAccountsGUI': cjwdev(
		'MSAGUI',
		'ManagedSvcAccountsGUIInstaller',
		'MSAGUISetup',
	),
	'Cjwdev.NTFSPermissionsReporter.Free': cjwdev(
		'NtfsReports',
		'NtfsPermissionsReporterInstaller',
		'NtfsPermissionsReporterInstaller',
	),
	'Cjwdev.ServiceCredentialsManager.Free': cjwdevStatic(
		'ServiceCredMan/ServiceCredentialsManagerFreeInstaller',
		'ServiceCredentialsManagerFreeInstaller.exe',
		'ServiceCredMan',
	),
	'Cjwdev.ServicePermissionsReporter': cjwdevStatic2(
		'ServicePermissionsReporter',
		'ServicePermissionsReporter',
	),
};
